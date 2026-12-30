/* Portfolio projects: Reevit, then the selected work (SELECTED), then the rest, latest first.
   This list is the source for every project index.
   `draft` excludes a project from public indexes and case-study routes.
   `featured` = landing tiles. `group` = work-index filter (?cat=products|commerce|drones|brands).
   Per-project case-study content lives in project-details.ts. */

export type ProjectGroup = 'products' | 'commerce' | 'drones' | 'brands';

export type Project = {
    order: number;
    slug: string;
    name: string;
    category: string;
    group: ProjectGroup;
    url: string;
    domain: string;
    cover: string;
    featured: boolean;
    draft?: boolean;
    desc: string;
};

export const GROUPS: Array<[ProjectGroup, string]> = [
    ['products', 'Products'],
    ['commerce', 'Commerce'],
    ['drones', 'Drones & aerial'],
    ['brands', 'Brands & events'],
];

const ALL_PROJECTS: Project[] = [
    {
        order: 1,
        slug: "reevit",
        name: "Reevit",
        category: "Payments",
        group: "products",
        url: "https://reevit.io/",
        domain: "reevit.io",
        cover: "/assets/covers/reevit.jpg",
        featured: true,
        desc: "Payments that don't miss. When one provider goes down, the next one picks up and your customers never notice.",
    },
    {
        order: 2,
        slug: "harbour-price",
        name: "Harbour Price",
        category: "Commerce platform",
        group: "commerce",
        url: "https://harbourprice.com/",
        domain: "harbourprice.com",
        cover: "/assets/covers/harbour-price.jpg",
        featured: true,
        desc: "Four counters, one basket. A complete commerce platform for groceries, hot meals, in-store sales and delivery in Accra.",
    },
    {
        order: 3,
        slug: "blavior",
        name: "Blavior",
        category: "Real estate",
        group: "products",
        url: "https://blavior.com/",
        domain: "blavior.com",
        cover: "/assets/covers/blavior.jpg",
        featured: false,
        desc: "Property to buy and rent in Ghana, from checked agents, with a consultant on hand to search for you.",
    },
    {
        order: 4,
        slug: "waytu",
        name: "Waytu",
        category: "Ride-sharing",
        group: "products",
        url: "https://www.waytu.io/",
        domain: "waytu.io",
        cover: "/assets/covers/waytu.jpg",
        featured: true,
        desc: "Community-driven ride-sharing that pairs nearby commuters for a cheaper, greener trip.",
    },
    {
        order: 5,
        slug: "miss-cookie-spices",
        name: "Miss Cookie Spices",
        category: "E-commerce",
        group: "commerce",
        url: "https://misscookieghana.com/",
        domain: "misscookieghana.com",
        cover: "/assets/covers/miss-cookie.jpg",
        featured: true,
        desc: "Premium Ghanaian spices and cooking ingredients, with a storefront built for mobile money.",
    },
    {
        order: 6,
        slug: "css",
        name: "CSS",
        category: "Technology agency",
        group: "brands",
        url: "https://techbycss.com/",
        domain: "techbycss.com",
        cover: "/assets/covers/css.jpg",
        featured: true,
        desc: "Technology that connects you to your customers. Software, payments, USSD and SMS, plus the networks and security a business runs on.",
    },
    {
        order: 7,
        slug: "drobotix",
        name: "Drobotix",
        category: "Ag-Tech Drones",
        group: "drones",
        url: "https://drobotixas.com/",
        domain: "drobotixas.com",
        cover: "/assets/covers/drobotix.jpg",
        featured: true,
        desc: "Drone technology, training and support that help farmers spray and survey at scale.",
    },
    {
        order: 8,
        slug: "studio-theon",
        name: "Studio Theon",
        category: "Agency",
        group: "commerce",
        url: "https://www.studiotheon.com/",
        domain: "studiotheon.com",
        cover: "/assets/covers/studio-theon.jpg",
        featured: true,
        desc: "A creative digital agency site with a storefront for seasonal souvenirs and gifts.",
    },
    {
        order: 9,
        slug: "kaejee",
        name: "Kaejee",
        category: "Online groceries",
        group: "commerce",
        url: "https://kaejee.com/",
        domain: "kaejee.com",
        cover: "/assets/covers/kaejee.jpg",
        featured: false,
        desc: "Rice, oils, tins, snacks and drinks, delivered across Ghana or picked up in Dome or Tema.",
    },
    {
        order: 10,
        slug: "dasheen-atelier",
        name: "Dasheen Atelier",
        category: "Fashion",
        group: "brands",
        url: "https://dasheenatelier.com/",
        domain: "dasheenatelier.com",
        cover: "/assets/covers/dasheen-atelier.jpg",
        featured: false,
        desc: "Made-to-measure bridal and traditional wear, finished by hand in Accra.",
    },
    {
        order: 11,
        slug: "dronehub",
        name: "Dronehub",
        category: "Drone sales & services",
        group: "drones",
        url: "https://www.dronehubafrica.com/",
        domain: "dronehubafrica.com",
        cover: "/assets/covers/dronehub.jpg",
        featured: false,
        desc: "Selling and servicing drones for consumer, enterprise and agriculture in Ghana.",
    },
    {
        order: 12,
        slug: "uavops",
        name: "UAVOps",
        category: "Aerial data intelligence",
        group: "drones",
        url: "https://www.uavops.com/",
        domain: "uavops.com",
        cover: "/assets/covers/uavops.jpg",
        featured: false,
        desc: "High-precision aerial intelligence that helps organisations make faster, safer and better-informed decisions.",
    },
    {
        order: 13,
        slug: "the-rumson",
        name: "The Rumson",
        category: "Restaurant",
        group: "commerce",
        url: "https://therumson.com/",
        domain: "therumson.com",
        cover: "/assets/covers/the-rumson.jpg",
        featured: false,
        desc: "Elevated Ghanaian comfort food in the heart of Labone, with online ordering for dine-in, takeaway and delivery.",
    },
    {
        order: 14,
        slug: "7even-sports-group",
        name: "7even Sports Group",
        category: "Sports club",
        group: "brands",
        url: "https://7evensportsgroup.com/",
        domain: "7evensportsgroup.com",
        cover: "/assets/covers/7even-sports.jpg",
        featured: false,
        desc: "Empowering Ghana's grassroots athletes through leagues, development programmes and global exposure.",
    },
    {
        order: 15,
        slug: "the-arck-interior",
        name: "The Arck Interior LTD",
        category: "Interior design",
        group: "brands",
        url: "https://thearckinteriorltd.com/",
        domain: "thearckinteriorltd.com",
        cover: "/assets/covers/the-arck.jpg",
        featured: false,
        desc: "Thoughtfully designed kitchens and living spaces that reflect your personality and style.",
    },
    {
        order: 16,
        slug: "desmond-weds-akyeamaa",
        name: "Desmond Weds Akyeamaa",
        category: "Wedding",
        group: "brands",
        url: "https://dna-8a83.fly.dev/",
        domain: "dna-8a83.fly.dev",
        cover: "/assets/covers/dna.jpg",
        featured: false,
        desc: "A wedding site for Desmond and Akyeamaa to share their love story with invited guests.",
    },
    {
        order: 17,
        slug: "undisciplined",
        name: "Undisciplined",
        category: "Education",
        group: "products",
        url: "https://undisciplined.vercel.app/",
        domain: "undisciplined.vercel.app",
        cover: "/assets/covers/undisciplined.jpg",
        featured: false,
        desc: "Education that's about understanding and applying knowledge to solve real-world problems.",
    },
];

// Public numbering stays consecutive so next-project navigation follows this list.
export const PROJECTS: Project[] = ALL_PROJECTS.filter((p) => !p.draft).map((p, index) => ({ ...p, order: index + 1 }));

/* Built for fun. Listed under "Side projects" on the landing and /work; each links straight to its live site,
   so there is no case study and no number. */
export type SideProject = Pick<Project, 'name' | 'category' | 'url' | 'domain' | 'cover' | 'desc'>;

export const SIDE_PROJECTS: SideProject[] = [
    {
        name: "CodeSketch",
        category: "Learn to code",
        url: "https://codesketchd.vercel.app/",
        domain: "codesketchd.vercel.app",
        cover: "/assets/covers/codesketch.jpg",
        desc: "Nine programming languages taught with animated sketches, a cast of cartoon animals and code you can run in the browser.",
    },
    {
        name: "Lumen",
        category: "Photo editor",
        url: "https://lumenlooks.vercel.app/",
        domain: "lumenlooks.vercel.app",
        cover: "/assets/covers/lumen.jpg",
        desc: "A darkroom in a browser tab. Kodak, Fuji and VHS looks, and your photos are never uploaded.",
    },
];

/* The landing's "Selected work", in this order. */
export const SELECTED = ['harbour-price', 'blavior', 'waytu'];

/* The studio. `opens` shows as a tag until that day; the daily rebuild then drops it. */
export const STUDIO = {
    name: 'Rei Labs',
    category: 'Studio',
    url: 'https://thereilabs.com/',
    domain: 'thereilabs.com',
    cover: '/assets/covers/rei-labs.jpg',
    desc: 'My studio for design, motion and software in Accra.',
    opens: { date: '2027-01-01', label: 'Opening 1 January 2027' },
};

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
export const pad2 = (n: number) => String(n).padStart(2, '0');
