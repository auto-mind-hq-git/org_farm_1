import { Sprout, Briefcase, Shovel } from 'lucide-react';

export const categories = [
    {
        id: 'seeds',
        name: 'Hybrid Seeds',
        icon: Sprout,
        image: 'https://images.unsplash.com/photo-1593345862024-ac547b1c3127?q=80&w=800&auto=format&fit=crop', // Seeds
        description: 'High-yield hybrid seeds for professional farming.'
    },
    {
        id: 'fertilizers',
        name: 'Fertilizers',
        icon: Briefcase, // approximating nutrient bag
        image: 'https://images.unsplash.com/photo-1622383563227-044011358d20?q=80&w=800&auto=format&fit=crop', // Fertilizer
        description: 'Premium organic and mineral fertilizers.'
    },
    {
        id: 'tools',
        name: 'Garden Tools',
        icon: Shovel,
        image: 'https://images.unsplash.com/photo-1416879156035-181600f47993?q=80&w=800&auto=format&fit=crop', // Tools
        description: 'Professional tools for every season.'
    }
];

export const products = [
    {
        id: 1,
        name: 'Golden Harvest Corn Seeds',
        category: 'Hybrid Seeds',
        price: 24.99,
        rating: 4.8,
        reviews: 124,
        image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?q=80&w=800&auto=format&fit=crop',
        tag: 'Bestseller'
    },
    {
        id: 2,
        name: 'Organic Nitrogen Boost',
        category: 'Fertilizers',
        price: 39.50,
        rating: 4.9,
        reviews: 89,
        image: 'https://images.unsplash.com/photo-1605000797499-95a05f212954?q=80&w=800&auto=format&fit=crop', // Soil/Fertilizer
        tag: 'Premium'
    },
    {
        id: 3,
        name: 'Titanium Spade Pro',
        category: 'Garden Tools',
        price: 55.00,
        rating: 4.7,
        reviews: 56,
        image: 'https://images.unsplash.com/photo-1617576683096-00fc8eecb375?q=80&w=800&auto=format&fit=crop',
        tag: 'New'
    },
    {
        id: 4,
        name: 'Heirloom Tomato Seeds',
        category: 'Hybrid Seeds',
        price: 12.99,
        rating: 4.6,
        reviews: 210,
        image: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?q=80&w=800&auto=format&fit=crop',
        tag: 'Popular'
    },
    {
        id: 5,
        name: 'Slow Release Granules',
        category: 'Fertilizers',
        price: 29.99,
        rating: 4.5,
        reviews: 78,
        image: 'https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?q=80&w=800&auto=format&fit=crop', // Granules concept
        tag: ''
    }
];

export const reviews = [
    {
        id: 1,
        name: "John D.",
        location: "Iowa, USA",
        crop: "Corn",
        rating: 5,
        text: "The germination rate on these hybrid seeds is phenomenal. Best harvest in 10 years.",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop"
    },
    {
        id: 2,
        name: "Sarah M.",
        location: "Kent, UK",
        crop: "Vegetables",
        rating: 5,
        text: "Documentation and support from Farm Store is verified expert level. My tomatoes are thriving.",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop"
    }
];
