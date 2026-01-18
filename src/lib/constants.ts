import { City, Amenity, PropertyType, BHKType, FurnishingType, FacingDirection } from '@/types';

export const SITE_CONFIG = {
  name: 'CribLiv',
  tagline: 'Find Your Perfect Home, Zero Brokerage',
  description: 'India\'s most trusted property rental platform with zero brokerage. Find verified homes, PGs, and apartments across major Indian cities.',
  url: 'https://cribliv.com',
  whatsappNumber: '911203251801',
  whatsappLink: 'https://wa.me/911203251801',
  supportEmail: 'support@cribliv.com',
  company: 'Cribliv Ventures Pvt Ltd.',
  year: 2026,
};

export const COLORS = {
  saffron: '#FF9933',
  white: '#FFFFFF',
  green: '#138808',
  deepBlue: '#1E40AF',
  orange: '#F97316',
  success: '#10B981',
};

export const CITIES: { value: City; label: string; labelHi: string }[] = [
  { value: 'mumbai', label: 'Mumbai', labelHi: 'मुंबई' },
  { value: 'delhi', label: 'Delhi', labelHi: 'दिल्ली' },
  { value: 'bangalore', label: 'Bangalore', labelHi: 'बैंगलोर' },
  { value: 'pune', label: 'Pune', labelHi: 'पुणे' },
  { value: 'hyderabad', label: 'Hyderabad', labelHi: 'हैदराबाद' },
  { value: 'chennai', label: 'Chennai', labelHi: 'चेन्नई' },
  { value: 'kolkata', label: 'Kolkata', labelHi: 'कोलकाता' },
  { value: 'ahmedabad', label: 'Ahmedabad', labelHi: 'अहमदाबाद' },
  { value: 'noida', label: 'Noida', labelHi: 'नोएडा' },
  { value: 'gurugram', label: 'Gurugram', labelHi: 'गुरुग्राम' },
  { value: 'lucknow', label: 'Lucknow', labelHi: 'लखनऊ' },
  { value: 'jaipur', label: 'Jaipur', labelHi: 'जयपुर' },
];

export const PROPERTY_TYPES: { value: PropertyType; label: string; labelHi: string }[] = [
  { value: 'apartment', label: 'Apartment', labelHi: 'अपार्टमेंट' },
  { value: 'independent-house', label: 'Independent House', labelHi: 'स्वतंत्र मकान' },
  { value: 'villa', label: 'Villa', labelHi: 'विला' },
  { value: 'pg', label: 'PG (Paying Guest)', labelHi: 'पीजी' },
  { value: 'flat', label: 'Flat', labelHi: 'फ्लैट' },
  { value: 'studio', label: 'Studio Apartment', labelHi: 'स्टूडियो अपार्टमेंट' },
];

export const BHK_TYPES: { value: BHKType; label: string }[] = [
  { value: '1RK', label: '1 RK' },
  { value: '1BHK', label: '1 BHK' },
  { value: '2BHK', label: '2 BHK' },
  { value: '3BHK', label: '3 BHK' },
  { value: '4BHK', label: '4 BHK' },
  { value: '4+BHK', label: '4+ BHK' },
  { value: 'single', label: 'Single Sharing (PG)' },
  { value: 'double', label: 'Double Sharing (PG)' },
  { value: 'triple', label: 'Triple Sharing (PG)' },
];

export const FURNISHING_TYPES: { value: FurnishingType; label: string; labelHi: string }[] = [
  { value: 'furnished', label: 'Fully Furnished', labelHi: 'पूर्ण सुसज्जित' },
  { value: 'semi-furnished', label: 'Semi-Furnished', labelHi: 'अर्ध-सुसज्जित' },
  { value: 'unfurnished', label: 'Unfurnished', labelHi: 'असज्जित' },
];

export const FACING_DIRECTIONS: { value: FacingDirection; label: string; labelHi: string }[] = [
  { value: 'north', label: 'North', labelHi: 'उत्तर' },
  { value: 'south', label: 'South', labelHi: 'दक्षिण' },
  { value: 'east', label: 'East', labelHi: 'पूर्व' },
  { value: 'west', label: 'West', labelHi: 'पश्चिम' },
  { value: 'north-east', label: 'North-East', labelHi: 'उत्तर-पूर्व' },
  { value: 'north-west', label: 'North-West', labelHi: 'उत्तर-पश्चिम' },
  { value: 'south-east', label: 'South-East', labelHi: 'दक्षिण-पूर्व' },
  { value: 'south-west', label: 'South-West', labelHi: 'दक्षिण-पश्चिम' },
];

export const AMENITIES: { value: Amenity; label: string; labelHi: string; icon: string }[] = [
  { value: 'ac', label: 'Air Conditioning', labelHi: 'एयर कंडीशनिंग', icon: 'Snowflake' },
  { value: 'wifi', label: 'WiFi', labelHi: 'वाईफाई', icon: 'Wifi' },
  { value: 'parking', label: 'Parking', labelHi: 'पार्किंग', icon: 'Car' },
  { value: 'power-backup', label: 'Power Backup', labelHi: 'पावर बैकअप', icon: 'Zap' },
  { value: 'water-supply-24x7', label: '24/7 Water Supply', labelHi: '24/7 पानी की आपूर्ति', icon: 'Droplets' },
  { value: 'gated-society', label: 'Gated Society', labelHi: 'गेटेड सोसायटी', icon: 'Shield' },
  { value: 'gym', label: 'Gym', labelHi: 'जिम', icon: 'Dumbbell' },
  { value: 'swimming-pool', label: 'Swimming Pool', labelHi: 'स्विमिंग पूल', icon: 'Waves' },
  { value: 'lift', label: 'Lift', labelHi: 'लिफ्ट', icon: 'ArrowUpDown' },
  { value: 'security', label: 'Security', labelHi: 'सुरक्षा', icon: 'ShieldCheck' },
  { value: 'cctv', label: 'CCTV', labelHi: 'सीसीटीवी', icon: 'Camera' },
  { value: 'play-area', label: 'Play Area', labelHi: 'खेल क्षेत्र', icon: 'Gamepad2' },
  { value: 'club-house', label: 'Club House', labelHi: 'क्लब हाउस', icon: 'Building' },
  { value: 'garden', label: 'Garden', labelHi: 'बगीचा', icon: 'Trees' },
  { value: 'intercom', label: 'Intercom', labelHi: 'इंटरकॉम', icon: 'Phone' },
  { value: 'fire-safety', label: 'Fire Safety', labelHi: 'अग्नि सुरक्षा', icon: 'Flame' },
  { value: 'visitor-parking', label: 'Visitor Parking', labelHi: 'विजिटर पार्किंग', icon: 'ParkingCircle' },
  { value: 'servant-room', label: 'Servant Room', labelHi: 'सर्वेंट रूम', icon: 'DoorOpen' },
  { value: 'washing-machine', label: 'Washing Machine', labelHi: 'वॉशिंग मशीन', icon: 'WashingMachine' },
  { value: 'refrigerator', label: 'Refrigerator', labelHi: 'रेफ्रिजरेटर', icon: 'Refrigerator' },
  { value: 'tv', label: 'TV', labelHi: 'टीवी', icon: 'Tv' },
  { value: 'microwave', label: 'Microwave', labelHi: 'माइक्रोवेव', icon: 'Microwave' },
  { value: 'gas-pipeline', label: 'Gas Pipeline', labelHi: 'गैस पाइपलाइन', icon: 'Flame' },
  { value: 'balcony', label: 'Balcony', labelHi: 'बालकनी', icon: 'Square' },
];

export const PARTNERS = [
  {
    name: 'NMIMS Mumbai',
    type: 'Incubation Partner',
    typeHi: 'इन्क्यूबेशन पार्टनर',
    logo: '/partners/nmims.png',
  },
  {
    name: 'NASSCOM',
    type: 'Incubation Partner',
    typeHi: 'इन्क्यूबेशन पार्टनर',
    logo: '/partners/nasscom.png',
  },
  {
    name: 'StartInUP - UP Government',
    type: 'Funded By',
    typeHi: 'द्वारा वित्त पोषित',
    logo: '/partners/startinup.png',
  },
  {
    name: 'DPIIT - Startup India',
    type: 'Recognized By',
    typeHi: 'द्वारा मान्यता प्राप्त',
    logo: '/partners/dpiit.png',
  },
];

export const NAV_ITEMS = [
  { label: 'List Property', labelHi: 'प्रॉपर्टी लिस्ट करें', href: '/list-property' },
  { label: 'About Us', labelHi: 'हमारे बारे में', href: '/about' },
  { label: 'How it Works', labelHi: 'यह कैसे काम करता है', href: '/#how-it-works' },
  { label: 'Features', labelHi: 'विशेषताएं', href: '/#features' },
];

export const FOOTER_LINKS = {
  getStarted: [
    { label: 'Find a Home', labelHi: 'घर खोजें', href: '/properties' },
    { label: 'List Your Home', labelHi: 'अपना घर लिस्ट करें', href: '/list-property' },
    { label: 'Register', labelHi: 'रजिस्टर करें', href: '/register' },
    { label: 'Login', labelHi: 'लॉगिन', href: '/login' },
  ],
  sections: [
    { label: 'CribLiv Verified', labelHi: 'क्रिबलिव वेरिफाइड', href: '/#verified' },
    { label: 'Savings', labelHi: 'बचत', href: '/#savings' },
    { label: 'CribLiv Care', labelHi: 'क्रिबलिव केयर', href: '/#care' },
    { label: 'How it Works', labelHi: 'यह कैसे काम करता है', href: '/#how-it-works' },
  ],
  support: [
    { label: 'About Us', labelHi: 'हमारे बारे में', href: '/about' },
    { label: 'Contact Us', labelHi: 'संपर्क करें', href: '/contact' },
    { label: 'Privacy Policy', labelHi: 'गोपनीयता नीति', href: '/privacy' },
    { label: 'Terms of Service', labelHi: 'सेवा की शर्तें', href: '/terms' },
  ],
};

export const PRICE_RANGES = [
  { min: 0, max: 5000, label: 'Under ₹5,000' },
  { min: 5000, max: 10000, label: '₹5,000 - ₹10,000' },
  { min: 10000, max: 20000, label: '₹10,000 - ₹20,000' },
  { min: 20000, max: 30000, label: '₹20,000 - ₹30,000' },
  { min: 30000, max: 50000, label: '₹30,000 - ₹50,000' },
  { min: 50000, max: 100000, label: '₹50,000 - ₹1,00,000' },
  { min: 100000, max: Infinity, label: 'Above ₹1,00,000' },
];

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
};

export const formatDate = (date: string): string => {
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date(date));
};

export const formatPhoneNumber = (phone: string): string => {
  if (phone.startsWith('+91')) return phone;
  if (phone.startsWith('91') && phone.length === 12) return `+${phone}`;
  return `+91 ${phone}`;
};
