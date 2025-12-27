export interface Host {
    id: string;
    name: string;
    age: number;
    location: string;
    role: string;
    mainImage: string;
    gallery: string[];
    bio: string;
    interests: string[];
    traits: string[];
    languages: string[];
    height: string;
    offers: Experience[];
}

export interface Experience {
    id: number;
    title: string;
    location: string;
    fee: number;
    cost: number;
    date: string;
    image: string;
    description: string;
    type: string;
}

export const HOSTS: Host[] = [
    {
        id: "isabella",
        name: "Isabella",
        age: 24,
        location: "Paris, France",
        role: "Model & Art Student",
        mainImage: "/images/host-isabella.jpg",
        gallery: ["/images/isabella-1.jpg", "/images/isabella-2.jpg", "/images/isabella-3.jpg"],
        bio: "Bonjour! I am Isabella, an art history student living in the heart of Paris. I have a passion for high fashion, surrealist art, and finding the hidden gems of this city. When I'm not studying at the Louvre, you can find me sketching in the Tuileries or enjoying a café au lait at Café de Flore. I value intellect, wit, and a gentleman who knows how to appreciate the finer details in life.",
        interests: ["Art History", "High Fashion", "Classic Literature", "Piano"],
        traits: ["Sophisticated", "Artistic", "Charming", "Romantic"],
        languages: ["French", "English", "Italian"],
        height: "175cm",
        offers: [
            {
                id: 1,
                title: "Evening at The Ritz",
                location: "Paris, France",
                fee: 800,
                cost: 300,
                date: "Oct 15, 2025",
                image: "/images/encounter-dinner.png",
                description: "Join me for an unforgettable evening of high-end dining and conversation. Dress code: Formal.",
                type: "Dinner Date"
            }
        ]
    },
    {
        id: "sofia",
        name: "Sofia",
        age: 26,
        location: "Florence, Italy",
        role: "Sommelier",
        mainImage: "/images/host-sofia.jpg",
        gallery: ["/images/sofia-1.jpg", "/images/sofia-2.jpg", "/images/sofia-3.jpg"],
        bio: "Ciao, I'm Sofia. Born and raised among the vineyards of Tuscany, I have developed a deep appreciation for nature, wine, and the slow life. As a certified Sommelier, I love sharing the stories behind every bottle. I am looking for a companion who enjoys long conversations under the stars, exploring the countryside, and savouring authentic Italian cuisine.",
        interests: ["Oenology", "Nature Walks", "Cooking", "Horse Riding"],
        traits: ["Warm", "Passionate", "Down-to-earth", "Elegant"],
        languages: ["Italian", "English", "Spanish"],
        height: "168cm",
        offers: [
            {
                id: 2,
                title: "Wine Tasting in Tuscany",
                location: "Florence, Italy",
                fee: 600,
                cost: 800,
                date: "Nov 02, 2025",
                image: "/images/encounter-wine.png",
                description: "Exploring the finest Chianti vineyards. I adore nature and fine wine.",
                type: "Weekend Getaway"
            }
        ]
    },
    {
        id: "anastasia",
        name: "Anastasia",
        age: 23,
        location: "New York, USA",
        role: "Ballerina",
        mainImage: "/images/host-anastasia.jpg",
        gallery: ["/images/anastasia-1.jpg", "/images/anastasia-2.jpg", "/images/anastasia-3.jpg"],
        bio: "Hello, love. I'm Anastasia. The city that never sleeps is my stage. As a professional dancer, I express myself through movement and grace. I thrive in the vibrant energy of New York's gala scene and exclusive parties. I am seeking a gentleman who matches my energy, loves the spotlight, and enjoys the glamour of high society.",
        interests: ["Ballet", "Nightlife", "Luxury Travel", "Yoga"],
        traits: ["Glamorous", "Energetic", "Confident", "Graceful"],
        languages: ["English", "Russian"],
        height: "172cm",
        offers: [
            {
                id: 3,
                title: "Gala Night Premiere",
                location: "New York, USA",
                fee: 1200,
                cost: 2000,
                date: "Dec 10, 2025",
                image: "/images/encounter-gala.png",
                description: "Be my plus one for the Met Gala after-party. Champagne included.",
                type: "Event Companion"
            }
        ]
    }

];

export interface Message {
    id: string;
    senderId: string;
    receiverId: string;
    text: string;
    timestamp: string;
    isRead: boolean;
}

export interface Conversation {
    id: string;
    hostId: string;
    userId: string;
    messages: Message[];
    lastMessage: Message;
}

export const CONVERSATIONS: Conversation[] = [
    {
        id: "conv_1",
        hostId: "isabella",
        userId: "user_1",
        messages: [
            {
                id: "m1",
                senderId: "isabella",
                receiverId: "user_1",
                text: "Bonjour! I saw your profile and thought we might share some interests.",
                timestamp: "2025-10-10T10:00:00Z",
                isRead: true
            },
            {
                id: "m2",
                senderId: "user_1",
                receiverId: "isabella",
                text: "Hi Isabella! I'd love to hear more about your art studies.",
                timestamp: "2025-10-10T10:05:00Z",
                isRead: true
            }
        ],
        lastMessage: {
            id: "m2",
            senderId: "user_1",
            receiverId: "isabella",
            text: "Hi Isabella! I'd love to hear more about your art studies.",
            timestamp: "2025-10-10T10:05:00Z",
            isRead: true
        }
    },
    {
        id: "conv_2",
        hostId: "sofia",
        userId: "user_1",
        messages: [
            {
                id: "m3",
                senderId: "sofia",
                receiverId: "user_1",
                text: "Ciao! Do you prefer red or white wine?",
                timestamp: "2025-10-11T18:30:00Z",
                isRead: false
            }
        ],
        lastMessage: {
            id: "m3",
            senderId: "sofia",
            receiverId: "user_1",
            text: "Ciao! Do you prefer red or white wine?",
            timestamp: "2025-10-11T18:30:00Z",
            isRead: false
        }
    }
];
