/* GitHub activity for the About page, read once at build time (the site is static).
   - Contribution calendar: GraphQL when GITHUB_TOKEN (or GH_TOKEN) is set, else the public
     github.com/users/<user>/contributions page, which needs no token.
   - Recent activity: the public events feed only, so nothing from private repos shows up.
   Every call fails soft: a missing piece hides its block instead of breaking the build. */

export const GITHUB_USER = 'felixyeboah';

const TOKEN = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';
const API = 'https://api.github.com';
const HEADERS: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'felixyeboah.dev-build',
    ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
};

export type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
/** one column of the graph, Sunday first; null where the year starts or ends mid-week */
export type Week = (Day | null)[];
export type Calendar = { total: number; weeks: Week[] };

export type Activity = { action: string; target: string; repo: string; url: string; date: Date };

async function get(url: string, init: RequestInit = {}) {
    const res = await fetch(url, { ...init, signal: AbortSignal.timeout(10_000) });
    if (!res.ok) throw new Error(`${res.status} ${url}`);
    return res;
}

function warn(what: string, err: unknown) {
    console.warn(`[github] ${what} skipped: ${err instanceof Error ? err.message : err}`);
}

/* ---------- contribution calendar ---------- */

const LEVEL = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 } as const;

async function daysFromGraphQL(): Promise<{ total: number; days: Day[] }> {
    const query = `query($login: String!) { user(login: $login) { contributionsCollection { contributionCalendar {
        totalContributions weeks { contributionDays { date contributionCount contributionLevel } } } } } }`;
    const res = await get(`${API}/graphql`, {
        method: 'POST',
        headers: { ...HEADERS, 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, variables: { login: GITHUB_USER } }),
    });
    const json = await res.json();
    const cal = json?.data?.user?.contributionsCollection?.contributionCalendar;
    if (!cal) throw new Error(json?.errors?.[0]?.message || 'no calendar in response');
    const days: Day[] = cal.weeks.flatMap((w: any) =>
        w.contributionDays.map((d: any) => ({
            date: d.date,
            count: d.contributionCount,
            level: LEVEL[d.contributionLevel as keyof typeof LEVEL] ?? 0,
        })),
    );
    return { total: cal.totalContributions, days };
}

async function daysFromProfilePage(): Promise<{ total: number; days: Day[] }> {
    const html = await (await get(`https://github.com/users/${GITHUB_USER}/contributions`, { headers: { 'User-Agent': HEADERS['User-Agent'] } })).text();
    /* each day is a <td data-date data-level id> with a <tool-tip for=id> holding "N contributions on …" */
    const tips = new Map<string, number>();
    for (const m of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>\s*(No|[\d,]+) contributions?/g)) {
        tips.set(m[1], m[2] === 'No' ? 0 : Number(m[2].replace(/,/g, '')));
    }
    const days: Day[] = [];
    for (const m of html.matchAll(/<td\b[^>]*>/g)) {
        const td = m[0];
        const date = td.match(/data-date="(\d{4}-\d{2}-\d{2})"/)?.[1];
        const level = td.match(/data-level="([0-4])"/)?.[1];
        if (!date || !level) continue;
        const id = td.match(/\bid="([^"]+)"/)?.[1] ?? '';
        days.push({ date, level: Number(level) as Day['level'], count: tips.get(id) ?? 0 });
    }
    if (!days.length) throw new Error('no days found in the contributions page');
    const totalText = html.match(/([\d,]+)\s+contributions?\s+in the last year/)?.[1];
    const total = totalText ? Number(totalText.replace(/,/g, '')) : days.reduce((n, d) => n + d.count, 0);
    return { total, days };
}

const DAY_MS = 86_400_000;

function toWeeks(days: Day[]): Week[] {
    const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
    const first = Date.parse(`${sorted[0].date}T00:00:00Z`);
    const start = first - new Date(first).getUTCDay() * DAY_MS; // the Sunday on or before the first day
    const weeks: Week[] = [];
    for (const d of sorted) {
        const t = Date.parse(`${d.date}T00:00:00Z`);
        const w = Math.floor((t - start) / (7 * DAY_MS));
        (weeks[w] ??= Array(7).fill(null))[new Date(t).getUTCDay()] = d;
    }
    return Array.from(weeks, (w) => w ?? Array(7).fill(null));
}

export async function getCalendar(): Promise<Calendar | null> {
    const sources = TOKEN ? [daysFromGraphQL, daysFromProfilePage] : [daysFromProfilePage];
    for (const source of sources) {
        try {
            const { total, days } = await source();
            return { total, weeks: toWeeks(days) };
        } catch (err) {
            warn(`calendar (${source.name})`, err);
        }
    }
    return null;
}

/* ---------- recent activity ---------- */

const branch = (ref: string) => ref.replace(/^refs\/heads\//, '');

export async function getActivity(limit = 3): Promise<Activity[]> {
    let events: any[];
    try {
        events = await (await get(`${API}/users/${GITHUB_USER}/events/public?per_page=50`, { headers: HEADERS })).json();
    } catch (err) {
        warn('activity', err);
        return [];
    }

    /* the feed is roughly, not strictly, newest first */
    events.sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at));

    const items: (Activity & { key: string; pr?: string })[] = [];
    const seen = new Set<string>();
    for (const e of events) {
        const repo: string = e.repo?.name ?? '';
        const p = e.payload ?? {};
        const date = new Date(e.created_at);
        let item: (typeof items)[number] | null = null;

        if (e.type === 'PullRequestEvent' && ['opened', 'merged', 'closed'].includes(p.action)) {
            const n = p.number ?? p.pull_request?.number;
            /* newest first, so a merged PR hides its own "opened" */
            const action = p.action === 'opened' ? 'Opened' : p.action === 'merged' || p.pull_request?.merged ? 'Merged' : 'Closed';
            item = { key: `pr:${repo}#${n}`, action, target: p.pull_request?.title || `pull request #${n}`, repo, url: `https://github.com/${repo}/pull/${n}`, date, pr: `${API}/repos/${repo}/pulls/${n}` };
        } else if (e.type === 'PushEvent' && p.ref?.startsWith('refs/heads/')) {
            const b = branch(p.ref);
            item = { key: `push:${repo}:${b}`, action: 'Pushed to', target: b, repo, url: `https://github.com/${repo}/tree/${b}`, date };
        } else if (e.type === 'ReleaseEvent' && p.action === 'published' && p.release) {
            const r = p.release;
            item = { key: `rel:${repo}:${r.tag_name}`, action: 'Released', target: r.name || r.tag_name, repo, url: r.html_url, date };
        } else if (e.type === 'CreateEvent' && p.ref_type === 'repository') {
            item = { key: `repo:${repo}`, action: 'Created', target: repo.split('/')[1], repo, url: `https://github.com/${repo}`, date };
        }

        if (item && !seen.has(item.key)) {
            seen.add(item.key);
            items.push(item);
        }
        if (items.length >= limit) break;
    }

    /* the public feed no longer carries PR titles, so look up the few on screen */
    await Promise.all(
        items.map(async (it) => {
            if (!it.pr || !it.target.startsWith('pull request #')) return;
            try {
                const pr = await (await get(it.pr, { headers: HEADERS })).json();
                if (pr?.title) it.target = pr.title;
            } catch (err) {
                warn(`PR title ${it.pr}`, err);
            }
        }),
    );

    return items.map(({ key: _k, pr: _p, ...a }) => a);
}
