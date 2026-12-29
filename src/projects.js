const sites = [
    {
        id: 'pahadgrow',
        title: 'PahadGrow',
        subtitle: 'Community & Business Platform in Uttarakhand',
        platformConfig: { label: 'PROJECT 01 • PRODUCT DESIGN' },
        layout: 'project_details',
        front: '/textures/gallery/pahadgrow_front.webp',
        painted: '/textures/gallery/pahadgrow_painted.webp',
        liveUrl: 'https://pahad-grow.vercel.app/',
        caseStudyUrl: 'https://pahad-grow-product-case-study-lg48tdg0y.vercel.app/',
        url: 'https://pahad-grow.vercel.app/',
        description: 'I designed search, marketplace and community flows for a platform connecting people across Uttarakhand.',
        role: 'Product Designer & Full Stack Developer',
        location: 'Uttarakhand, India',
        techStack: ['/textures/gallery/reactlogo.webp', '/textures/gallery/tailwindlogo.webp', '/textures/gallery/jslogo.webp', '/textures/gallery/htmllogo.webp']
    },
    {
        id: 'maadunagiri',
        title: 'Maa Dunagiri Rental',
        subtitle: 'Local Rental Business Platform',
        platformConfig: { label: 'PROJECT 02 • PRODUCT DESIGN' },
        layout: 'project_details',
        front: '/textures/gallery/maadunagiri_front.webp',
        painted: '/textures/gallery/maadunagiri_painted.webp',
        liveUrl: 'https://maadunagirirental.in/',
        caseStudyUrl: 'https://maa-dunagiri-rental-product-case-st.vercel.app/',
        url: 'https://maadunagirirental.in/',
        description: 'I built a mobile rental site where riders compare bikes and prices, then enquire on WhatsApp.',
        role: 'Product Designer & Frontend Developer',
        location: 'Almora, Uttarakhand',
        techStack: ['/textures/gallery/reactlogo.webp', '/textures/gallery/tailwindlogo.webp', '/textures/gallery/htmllogo.webp', '/textures/gallery/csslogo.webp']
    }
];

const apps = [
    {
        "id": "jatrigo",
        "title": "Jatrigo",
        "subtitle": "Ride booking",
        "description": "A ride booking experience covering pickup, destination selection and the trip journey.",
        "url": "https://www.figma.com/design/YJwxiHJ9A4RDwawVv2wSkN/Jatrigo?t=tJNqwMJtKLBXVKdb-0",
        "action": "View in Figma"
    },
    {
        "id": "enno",
        "title": "Enno Dating",
        "subtitle": "Social discovery",
        "description": "A dating app design exploring how people introduce themselves, discover profiles and connect.",
        "url": "https://www.figma.com/design/I6YVO8HUo5hyPJCQjdQmgF/Enno-Dating?t=H21YqsT4DSErs03m-0",
        "action": "View in Figma"
    },
    {
        "id": "money",
        "title": "Money Code Quest",
        "subtitle": "Financial education",
        "description": "I designed chapter progression and unlockable activities to help children practise money skills through play.",
        "url": "https://play.google.com/store/apps/details?id=com.moneycodelab.moneycodequest",
        "action": "Google Play"
    }
]

export const projects = [...sites, ...apps.map((app, i) => ({
    ...app,
    layout: 'project_details',
    platformConfig: { label: 'PROJECT 0' + (i + 3) + ' • MOBILE DESIGN' },
    front: '/textures/gallery/' + app.id + '.svg',
    painted: '/textures/gallery/' + app.id + '-color.svg',
    role: 'UI/UX Designer',
    techStack: []
}))];
