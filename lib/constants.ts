export type EventItem = {
    title: string;
    image: string;
    slug: string;
    location: string;
    date: string;
    time: string;
    overview: string | null;
    details: EventDetails | null;
    agenda: AgendaItem[] | null;
    organizer: Organizer | null;
    tags: string[] | null;
    similarEvents: EventItem[] | null;
}

export type EventDetails = {
    duration: string;
    price: string;
    capacity: number;
    language: string;
    category: string;
    level: string;
    prerequisites: string[];
}

export type AgendaItem = {
    time: string;
    title: string;
    description: string;
    speaker?: string;
}

export type Organizer = {
    name: string;
    logo: string;
    description: string;
    website: string;
    contactEmail: string;
}

// ابتدا آرایه رویدادها را بدون similarEvents تعریف می‌کنیم
const baseEvents: Omit<EventItem, 'similarEvents'>[] = [
    {
        image: '/images/event1.png',
        title: 'Tech Innovation Summit 2025',
        slug: 'tech-innovation-summit-2025',
        location: 'San Francisco, USA',
        date: '2025-03-18',
        time: '09:00 AM',
        overview: 'Join the most anticipated technology conference of the year, bringing together industry leaders, innovators, and visionaries to explore the future of tech.',
        details: {
            duration: '2 days',
            price: '$299 - $899',
            capacity: 1500,
            language: 'English',
            category: 'Technology',
            level: 'Intermediate to Advanced',
            prerequisites: ['Basic tech knowledge', 'Interest in innovation']
        },
        agenda: [
            {
                time: '09:00 - 10:00',
                title: 'Opening Keynote',
                description: 'The Future of Technology Innovation',
                speaker: 'Elon Musk'
            },
            {
                time: '10:15 - 11:30',
                title: 'AI Revolution Panel',
                description: 'Discussing the impact of AI on various industries'
            }
        ],
        organizer: {
            name: 'TechForward Association',
            logo: '/images/techforward-logo.png',
            description: 'Leading technology advocacy group promoting innovation worldwide',
            website: 'https://techforward.org',
            contactEmail: 'events@techforward.org'
        },
        tags: ['Technology', 'Innovation', 'Startups', 'AI']
    },
    {
        image: '/images/event2.png',
        title: 'Global Startup Conference',
        slug: 'global-startup-conference',
        location: 'Berlin, Germany',
        date: '2025-04-02',
        time: '10:30 AM',
        overview: 'A global gathering of entrepreneurs, investors, and ecosystem builders shaping the future of startups.',
        details: {
            duration: '3 days',
            price: '€199 - €599',
            capacity: 2000,
            language: 'English, German',
            category: 'Startup & Entrepreneurship',
            level: 'All Levels',
            prerequisites: ['Entrepreneurial mindset']
        },
        agenda: [
            {
                time: '10:30 - 11:45',
                title: 'Startup Funding Strategies',
                description: 'Learn how to secure funding for your venture'
            }
        ],
        organizer: {
            name: 'Startup Europe',
            logo: '/images/startupeurope-logo.png',
            description: 'EU initiative supporting startup ecosystem development',
            website: 'https://startupeurope.eu',
            contactEmail: 'conference@startupeurope.eu'
        },
        tags: ['Startup', 'Funding', 'Entrepreneurship', 'Networking']
    },
    {
        image: '/images/event3.png',
        title: 'AI & Machine Learning Expo',
        slug: 'ai-machine-learning-expo',
        location: 'London, UK',
        date: '2025-05-10',
        time: '11:00 AM',
        overview: 'The premier exhibition and conference for artificial intelligence and machine learning technologies.',
        details: {
            duration: '2 days',
            price: '£249 - £799',
            capacity: 3000,
            language: 'English',
            category: 'Artificial Intelligence',
            level: 'Intermediate to Expert',
            prerequisites: ['Basic programming knowledge', 'Understanding of ML concepts']
        },
        agenda: [
            {
                time: '11:00 - 12:30',
                title: 'Deep Learning Workshop',
                description: 'Hands-on session on neural networks'
            }
        ],
        organizer: {
            name: 'AI Excellence Forum',
            logo: '/images/aiexcellence-logo.png',
            description: 'Global community advancing artificial intelligence research and applications',
            website: 'https://aiexcellence.org',
            contactEmail: 'expo@aiexcellence.org'
        },
        tags: ['AI', 'Machine Learning', 'Deep Learning', 'Data Science']
    },
    {
        image: '/images/event4.png',
        title: 'Digital Marketing World Forum',
        slug: 'digital-marketing-world-forum',
        location: 'Dubai, UAE',
        date: '2025-06-22',
        time: '09:30 AM',
        overview: 'The leading digital marketing event in the Middle East, showcasing the latest trends and strategies.',
        details: {
            duration: '2 days',
            price: '$199 - $499',
            capacity: 1200,
            language: 'English, Arabic',
            category: 'Marketing',
            level: 'All Levels',
            prerequisites: ['Basic marketing knowledge']
        },
        agenda: [
            {
                time: '09:30 - 10:45',
                title: 'Social Media Mastery',
                description: 'Advanced social media marketing techniques'
            }
        ],
        organizer: {
            name: 'Digital Marketing Association',
            logo: '/images/dma-logo.png',
            description: 'Professional organization for digital marketing practitioners',
            website: 'https://digitalmarketing.ae',
            contactEmail: 'forum@digitalmarketing.ae'
        },
        tags: ['Digital Marketing', 'SEO', 'Social Media', 'Content Marketing']
    },
    {
        image: '/images/event5.png',
        title: 'Web Developers Meetup',
        slug: 'web-developers-meetup',
        location: 'Toronto, Canada',
        date: '2025-07-15',
        time: '02:00 PM',
        overview: 'Monthly gathering of web developers to share knowledge, network, and discuss latest web technologies.',
        details: {
            duration: '4 hours',
            price: 'Free',
            capacity: 200,
            language: 'English',
            category: 'Web Development',
            level: 'All Levels',
            prerequisites: ['Interest in web development']
        },
        agenda: [
            {
                time: '14:00 - 15:00',
                title: 'React 18 New Features',
                description: 'Exploring the latest updates in React'
            }
        ],
        organizer: {
            name: 'Toronto Dev Community',
            logo: '/images/torontodev-logo.png',
            description: 'Local community of developers in Toronto area',
            website: 'https://torontodev.com',
            contactEmail: 'meetups@torontodev.com'
        },
        tags: ['Web Development', 'JavaScript', 'React', 'Frontend']
    },
    {
        image: '/images/event6.png',
        title: 'Cyber Security Conference',
        slug: 'cyber-security-conference',
        location: 'Amsterdam, Netherlands',
        date: '2025-08-05',
        time: '10:00 AM',
        overview: 'Annual cybersecurity conference focusing on the latest threats, defenses, and industry best practices.',
        details: {
            duration: '3 days',
            price: '€299 - €999',
            capacity: 1800,
            language: 'English',
            category: 'Cybersecurity',
            level: 'Intermediate to Expert',
            prerequisites: ['Basic cybersecurity knowledge']
        },
        agenda: [
            {
                time: '10:00 - 11:30',
                title: 'Zero Trust Architecture',
                description: 'Implementing modern security frameworks'
            }
        ],
        organizer: {
            name: 'Security Alliance Europe',
            logo: '/images/securityalliance-logo.png',
            description: 'European cybersecurity standards and advocacy organization',
            website: 'https://securityalliance.eu',
            contactEmail: 'conference@securityalliance.eu'
        },
        tags: ['Cybersecurity', 'Network Security', 'Privacy', 'Encryption']
    },
    {
        image: '/images/event-full.png',
        title: 'Future of Cloud Computing',
        slug: 'future-of-cloud-computing',
        location: 'Singapore',
        date: '2025-09-12',
        time: '01:00 PM',
        overview: 'Exploring the next generation of cloud technologies and their impact on business transformation.',
        details: {
            duration: '2 days',
            price: '$349 - $849',
            capacity: 1600,
            language: 'English, Mandarin',
            category: 'Cloud Computing',
            level: 'Intermediate to Advanced',
            prerequisites: ['Basic cloud computing knowledge']
        },
        agenda: [
            {
                time: '13:00 - 14:30',
                title: 'Multi-Cloud Strategies',
                description: 'Managing workloads across multiple cloud providers'
            }
        ],
        organizer: {
            name: 'Cloud Innovation Council',
            logo: '/images/cloudcouncil-logo.png',
            description: 'Non-profit organization promoting cloud technology adoption',
            website: 'https://cloudinnovation.org',
            contactEmail: 'events@cloudinnovation.org'
        },
        tags: ['Cloud Computing', 'AWS', 'Azure', 'DevOps']
    }
];

// تابع برای پیدا کردن رویدادهای مشابه
function findSimilarEvents(currentSlug: string, tags: string[] | null): EventItem[] {
    if (!tags || tags.length === 0) return [];
    
    return baseEvents
        .filter(event => 
            event.slug !== currentSlug && 
            event.tags && 
            event.tags.some(tag => tags.includes(tag))
        )
        .slice(0, 3)
        .map(event => ({
            ...event,
            similarEvents: [] // مقدار موقتی
        }));
}

// تبدیل baseEvents به آرایه کامل EventItem با similarEvents
export const events: EventItem[] = baseEvents.map(event => {
    // پیدا کردن رویدادهای مشابه برای هر رویداد
    const similarEvents = findSimilarEvents(event.slug, event.tags);
    
    return {
        ...event,
        similarEvents: similarEvents.length > 0 ? similarEvents : null
    };
});

// تابع کمکی برای پیدا کردن رویداد بر اساس slug
export function getEventBySlug(slug: string): EventItem | undefined {
    return events.find(event => event.slug === slug);
}

// تابع برای گرفتن رویدادهای مشابه برای یک رویداد خاص
export function getSimilarEvents(slug: string): EventItem[] {
    const event = getEventBySlug(slug);
    return event?.similarEvents || [];
}