import { Car } from "../types";

export const CARS: Car[] = [
  { id: 1,  name: "Porsche 911 GT3",      year: "2025", category: "Sports",   tag: "Featured",  available: true,  pricePerDay: 980,  image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=90", specs: { speed: "Sports Car",    transmission: "Automatic",  fuel: "Petrol",   seats: "2 Seats" } },
  { id: 2,  name: "BMW 7 Series",         year: "2025", category: "Sedan",    tag: "Popular",   available: true,  pricePerDay: 650,  image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=90", specs: { speed: "Luxury Car",    transmission: "Automatic",  fuel: "Hybrid",   seats: "5 Seats" } },
  { id: 3,  name: "Luxury Sedan",         year: "2025", category: "Sedan",    tag: null,        available: true,  pricePerDay: 720,  image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&q=90", specs: { speed: "Luxury Sedan",  transmission: "4-Manual",   fuel: "All Time", seats: "2+ Seats"} },
  { id: 4,  name: "Mercedes-AMG GT",      year: "2025", category: "Sports",   tag: "Premium",   available: true,  pricePerDay: 1100, image: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=1200&q=90", specs: { speed: "Sports Car",    transmission: "Automatic",  fuel: "Petrol",   seats: "2 Seats" } },
  { id: 5,  name: "Range Rover SVR",      year: "2025", category: "SUV",      tag: "Exclusive", available: true,  pricePerDay: 850,  image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&q=90", specs: { speed: "Luxury SUV",    transmission: "Automatic",  fuel: "Diesel",   seats: "5 Seats" } },
  { id: 6,  name: "Lamborghini Huracán",  year: "2025", category: "Sports",   tag: "Premium",   available: true,  pricePerDay: 1800, image: "https://images.unsplash.com/photo-1676218207910-2aef102810ce?q=80&w=3431&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", specs: { speed: "Super Car",     transmission: "Automatic",  fuel: "Petrol",   seats: "2 Seats" } },
  { id: 7,  name: "Rolls-Royce Ghost",    year: "2025", category: "Sedan",    tag: "Ultra Lux", available: false, pricePerDay: 2200, image: "https://images.unsplash.com/photo-1631295868223-63265b40d9e4?w=1200&q=90", specs: { speed: "Luxury Car",    transmission: "Automatic",  fuel: "Petrol",   seats: "5 Seats" } },
  { id: 8,  name: "Tesla Model S Plaid",  year: "2025", category: "Electric", tag: "New",       available: true,  pricePerDay: 420,  image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=1200&q=90", specs: { speed: "EV Sedan",      transmission: "Auto-Drive", fuel: "Electric", seats: "5 Seats" } },
  { id: 9,  name: "Bentley Bentayga",     year: "2025", category: "SUV",      tag: "Exclusive", available: true,  pricePerDay: 1400, image: "https://images.unsplash.com/photo-1563720360172-67b8f3dce741?w=1200&q=90", specs: { speed: "Luxury SUV",    transmission: "Automatic",  fuel: "Petrol",   seats: "5 Seats" } },
  { id: 10, name: "Ferrari Roma",         year: "2025", category: "Sports",   tag: "Featured",  available: true,  pricePerDay: 1650, image: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=1200&q=90", specs: { speed: "Grand Tourer",  transmission: "Automatic",  fuel: "Petrol",   seats: "2 Seats" } },
  { id: 11, name: "Audi RS e-tron GT",    year: "2025", category: "Electric", tag: "New",       available: true,  pricePerDay: 580,  image: "https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?w=1200&q=90", specs: { speed: "EV Sports",     transmission: "Auto-Drive", fuel: "Electric", seats: "4 Seats" } },
  { id: 12, name: "Mercedes G-Wagon",     year: "2025", category: "SUV",      tag: "Popular",   available: false, pricePerDay: 750,  image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200&q=90", specs: { speed: "Luxury SUV",    transmission: "Automatic",  fuel: "Petrol",   seats: "5 Seats" } },
];


  export const locations = [
    {
      city: 'Abu Dhabi',
      address: 'Abu Dhabi International Airport',
      postal: 'AD 12345',
      phone: '+971 50 123 4567',
      email: 'abudhabi@prestigedrive.com',
      hours: 'Mon-Sun: 8:00 AM - 10:00 PM'
    },
    {
      city: 'Dubai',
      address: 'Dubai International Financial Centre',
      postal: 'PO Box 506676',
      phone: '+971 4 401 9000',
      email: 'dubai@prestigedrive.com',
      hours: 'Mon-Sun: 24/7 Available'
    },
    
  ];

  export const contactMethods = [
    {
      title: 'General Inquiries',
      icon: '✉',
      detail: 'info@prestigedrive.com',
      description: 'For all general questions and information'
    },
    {
      title: 'Reservations',
      icon: '◆',
      detail: '+1 800 PRESTIGE',
      description: '24/7 booking and concierge service'
    },
    {
      title: 'Corporate',
      icon: '◈',
      detail: 'corporate@prestigedrive.com',
      description: 'Business partnerships and enterprise solutions'
    },
    {
      title: 'Support',
      icon: '◇',
      detail: 'support@prestigedrive.com',
      description: 'Assistance with existing bookings'
    }
  ];

  export const faqs = [
    {
      question: 'What are your rental requirements?',
      answer: 'Drivers must be at least 25 years old with a valid driver\'s license held for a minimum of 2 years. International licenses are accepted with proper documentation.'
    },
    {
      question: 'Do you offer chauffeur services?',
      answer: 'Yes, we provide professional chauffeur services for all vehicles in our fleet. Our experienced drivers ensure a comfortable and luxurious travel experience.'
    },
    {
      question: 'Can I rent a vehicle for long-term use?',
      answer: 'Absolutely. We offer flexible rental periods from daily to monthly arrangements with special rates for extended bookings.'
    },
    {
      question: 'What is your cancellation policy?',
      answer: 'Cancellations made 48 hours before pickup receive a full refund. Cancellations within 48 hours are subject to a 50% charge.'
    }
  ];

  export const posts = [
    {
      id: 2,
      title: 'Behind the Wheel: McLaren 720S Performance Review',
      excerpt: 'An intimate look at one of the most exhilarating driving experiences available.',
      image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80',
      category: 'Luxury Cars',
      date: 'Feb 8, 2026',
      readTime: '6 min read',
      author: 'Sarah Martinez'
    },
    {
      id: 3,
      title: 'The Ultimate Guide to Chauffeur Services',
      excerpt: 'Elevate your corporate events with professional luxury transportation.',
      image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80',
      category: 'Lifestyle',
      date: 'Feb 5, 2026',
      readTime: '5 min read',
      author: 'James Butler'
    },
    {
      id: 4,
      title: 'Electric Luxury: The Future of Premium Mobility',
      excerpt: 'How electric vehicles are redefining the luxury automotive landscape.',
      image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800&q=80',
      category: 'Industry News',
      date: 'Feb 3, 2026',
      readTime: '7 min read',
      author: 'Emma Thompson'
    },
    {
      id: 5,
      title: 'Weekend Escapes: California Coast in a Convertible',
      excerpt: 'The perfect routes and destinations for an unforgettable coastal drive.',
      image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80',
      category: 'Travel',
      date: 'Jan 30, 2026',
      readTime: '6 min read',
      author: 'Michael Rivers'
    },
    {
      id: 6,
      title: 'Maintaining Your Luxury Vehicle: Expert Tips',
      excerpt: 'Professional insights on keeping your premium automobile in pristine condition.',
      image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&q=80',
      category: 'Lifestyle',
      date: 'Jan 28, 2026',
      readTime: '5 min read',
      author: 'David Park'
    },
    {
      id: 7,
      title: 'Bentley Continental GT: A Study in Elegance',
      excerpt: 'Exploring the perfect marriage of performance and refinement.',
      image: 'https://images.unsplash.com/photo-1563720360172-67b8f3dce741?w=800&q=80',
      category: 'Luxury Cars',
      date: 'Jan 25, 2026',
      readTime: '8 min read',
      author: 'Victoria Sterling'
    }
  ];