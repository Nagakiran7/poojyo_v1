export interface PujaService {
  id: string;
  name: string;
  price: number;
  duration: string;
  category: string;
  description: string;
  includes: string[];
  requirements: string[];
}

export const pujaServices: PujaService[] = [
  // Ganesha Pujas
  {
    id: 'ganapathi-puja',
    name: 'Ganapathi / Ganesha Puja',
    price: 3299,
    duration: '2-3 hours',
    category: 'Ganesha',
    description: 'Traditional Ganesha worship for removing obstacles and new beginnings',
    includes: ['Priest services', 'Basic puja materials', 'Prasadam'],
    requirements: ['Flowers', 'Fruits', 'Sweets']
  },
  {
    id: 'maha-ganapathi-puja-homa',
    name: 'Maha Ganapathi Puja and Homa',
    price: 6299,
    duration: '4-5 hours',
    category: 'Ganesha',
    description: 'Elaborate Ganesha worship with fire ritual for maximum blessings',
    includes: ['Priest services', 'Homa materials', 'Complete puja setup', 'Prasadam'],
    requirements: ['Homa kund setup space', 'Flowers', 'Fruits', 'Ghee']
  },
  {
    id: 'ganesha-chaturthi-puja',
    name: 'Ganesha Chaturthi Puja',
    price: 3299,
    duration: '2-3 hours',
    category: 'Ganesha',
    description: 'Special Ganesha Chaturthi celebration puja',
    includes: ['Priest services', 'Festival puja materials', 'Modak prasadam'],
    requirements: ['Ganesha idol', 'Flowers', 'Modak', 'Fruits']
  },

  // Satyanarayana Pujas
  {
    id: 'satyanarayana-north',
    name: 'Satyanarayana (North)',
    price: 2899,
    duration: '3-4 hours',
    category: 'Satyanarayana',
    description: 'North Indian style Satyanarayana puja for prosperity',
    includes: ['Priest services', 'Puja materials', 'Prasadam preparation'],
    requirements: ['Banana leaves', 'Panchamrit ingredients', 'Fruits']
  },
  {
    id: 'satyanarayana-south',
    name: 'Satyanarayana Puja (South)',
    price: 3899,
    duration: '3-4 hours',
    category: 'Satyanarayana',
    description: 'South Indian style Satyanarayana puja with traditional rituals',
    includes: ['Priest services', 'South Indian puja materials', 'Traditional prasadam'],
    requirements: ['Banana leaves', 'Coconut', 'Jaggery', 'Fruits']
  },

  // Lakshmi Pujas
  {
    id: 'lakshmi-puja',
    name: 'Lakshmi Puja',
    price: 3299,
    duration: '2-3 hours',
    category: 'Lakshmi',
    description: 'Goddess Lakshmi worship for wealth and prosperity',
    includes: ['Priest services', 'Puja materials', 'Lakshmi prasadam'],
    requirements: ['Red flowers', 'Coins', 'Sweets', 'Lotus flowers']
  },
  {
    id: 'deepavali-lakshmi-puja',
    name: 'Deepavali/Diwali Lakshmi Puja',
    price: 3299,
    duration: '2-3 hours',
    category: 'Lakshmi',
    description: 'Special Diwali Lakshmi puja for festival celebrations',
    includes: ['Priest services', 'Festival decorations', 'Diwali prasadam'],
    requirements: ['Diyas', 'Rangoli materials', 'Sweets', 'Flowers']
  },
  {
    id: 'vara-mahalakshmi-puja',
    name: 'Vara Mahalakshmi Puja',
    price: 2299,
    duration: '2-3 hours',
    category: 'Lakshmi',
    description: 'Friday Mahalakshmi puja for continuous prosperity',
    includes: ['Priest services', 'Puja materials', 'Prasadam'],
    requirements: ['Yellow flowers', 'Turmeric', 'Kumkum', 'Fruits']
  },

  // Durga Pujas
  {
    id: 'durga-puja-one-day',
    name: 'Durga Puja (One day)',
    price: 3299,
    duration: '4-5 hours',
    category: 'Durga',
    description: 'Single day Durga Mata worship for protection and strength',
    includes: ['Priest services', 'Puja materials', 'Durga prasadam'],
    requirements: ['Red flowers', 'Coconut', 'Fruits', 'Sweets']
  },
  {
    id: 'durga-puja-first-last',
    name: 'Durga Puja (First and Last day)',
    price: 5899,
    duration: '8-10 hours (2 days)',
    category: 'Durga',
    description: 'Traditional Durga puja covering first and last day rituals',
    includes: ['Priest services for 2 days', 'Complete puja setup', 'Prasadam both days'],
    requirements: ['Durga idol/picture', 'Red cloth', 'Flowers', 'Fruits']
  },

  // Griha Pravesha Pujas
  {
    id: 'griha-pravesha-north-grand',
    name: 'Griha Pravesha Puja (North) – Grand',
    price: 14799,
    duration: '6-8 hours',
    category: 'Griha Pravesha',
    description: 'Grand housewarming ceremony with elaborate rituals',
    includes: ['Multiple priests', 'Complete puja setup', 'Homa', 'Feast arrangements'],
    requirements: ['New house keys', 'Kalash', 'Cow/milk', 'Rice', 'Flowers']
  },
  {
    id: 'griha-pravesha-north-simple',
    name: 'Griha Pravesha Puja (North) – Simple',
    price: 4899,
    duration: '3-4 hours',
    category: 'Griha Pravesha',
    description: 'Simple housewarming ceremony with essential rituals',
    includes: ['Priest services', 'Basic puja materials', 'Prasadam'],
    requirements: ['House keys', 'Kalash', 'Rice', 'Flowers']
  },
  {
    id: 'griha-pravesh-south-regular',
    name: 'Griha Pravesh Puja (South) – Regular',
    price: 11299,
    duration: '5-6 hours',
    category: 'Griha Pravesha',
    description: 'South Indian style housewarming with traditional customs',
    includes: ['Priest services', 'South Indian rituals', 'Traditional setup'],
    requirements: ['Mango leaves', 'Kolam materials', 'Coconut', 'Banana']
  },
  {
    id: 'griha-pravesha-south-simple',
    name: 'Griha Pravesha Puja (South) – Simple',
    price: 7299,
    duration: '3-4 hours',
    category: 'Griha Pravesha',
    description: 'Simple South Indian housewarming ceremony',
    includes: ['Priest services', 'Basic South Indian materials', 'Prasadam'],
    requirements: ['Mango leaves', 'Coconut', 'Rice', 'Flowers']
  },
  {
    id: 'griha-pravesha-rented',
    name: 'Griha Pravesha Puja (Rented House)',
    price: 3899,
    duration: '2-3 hours',
    category: 'Griha Pravesha',
    description: 'Special puja for rented house blessing',
    includes: ['Priest services', 'Puja materials', 'Prasadam'],
    requirements: ['House keys', 'Flowers', 'Fruits', 'Incense']
  },

  // Vastu Pujas
  {
    id: 'vaastu-shanti-homa',
    name: 'Vaastu Shanti and Homa',
    price: 5299,
    duration: '4-5 hours',
    category: 'Vastu',
    description: 'Vastu correction puja with fire ritual',
    includes: ['Priest services', 'Homa materials', 'Vastu corrections', 'Prasadam'],
    requirements: ['House plan', 'Homa setup space', 'Ghee', 'Flowers']
  },
  {
    id: 'vastu-shanti-rented',
    name: 'Vastu Shanti Puja (Rented House)',
    price: 3899,
    duration: '2-3 hours',
    category: 'Vastu',
    description: 'Vastu harmony puja for rented properties',
    includes: ['Priest services', 'Puja materials', 'Prasadam'],
    requirements: ['Compass', 'Flowers', 'Fruits', 'Incense']
  },

  // Life Event Pujas
  {
    id: 'namakaran-puja',
    name: 'Namakaran Puja',
    price: 3899,
    duration: '2-3 hours',
    category: 'Life Events',
    description: 'Baby naming ceremony with traditional rituals',
    includes: ['Priest services', 'Naming ceremony materials', 'Prasadam'],
    requirements: ['Baby present', 'Gold/silver item', 'Flowers', 'Sweets']
  },
  {
    id: 'namakaran-ayushya-homa',
    name: 'Namakaran Puja with Ayushya Homa',
    price: 5899,
    duration: '4-5 hours',
    category: 'Life Events',
    description: 'Naming ceremony with longevity fire ritual',
    includes: ['Priest services', 'Homa materials', 'Complete ceremony setup'],
    requirements: ['Baby present', 'Homa setup', 'Gold item', 'Ghee']
  },
  {
    id: 'annaprashana-ceremony',
    name: 'Annaprashana Ceremony',
    price: 2899,
    duration: '2-3 hours',
    category: 'Life Events',
    description: 'First food feeding ceremony for babies',
    includes: ['Priest services', 'Ceremony materials', 'Prasadam'],
    requirements: ['Baby present', 'Rice', 'Silver spoon', 'Fruits']
  },
  {
    id: 'aksharabhyasa-puja',
    name: 'Aksharabhyasa / Haate Kori Puja',
    price: 3299,
    duration: '2-3 hours',
    category: 'Life Events',
    description: 'First learning/writing ceremony for children',
    includes: ['Priest services', 'Learning materials blessing', 'Prasadam'],
    requirements: ['Child present', 'Books/slate', 'Flowers', 'Sweets']
  },
  {
    id: 'mundan-puja',
    name: 'Mundan / Chavala / Chudakarana Puja',
    price: 4299,
    duration: '2-3 hours',
    category: 'Life Events',
    description: 'First hair cutting ceremony for children',
    includes: ['Priest services', 'Ceremony materials', 'Hair preservation'],
    requirements: ['Child present', 'New clothes', 'Flowers', 'Sweets']
  },
  {
    id: 'birthday-puja',
    name: 'Birthday Puja',
    price: 3899,
    duration: '1-2 hours',
    category: 'Life Events',
    description: 'Birthday blessing ceremony',
    includes: ['Priest services', 'Birthday puja materials', 'Prasadam'],
    requirements: ['Person present', 'Flowers', 'Fruits', 'Sweets']
  },
  {
    id: 'engagement-puja',
    name: 'Engagement Puja',
    price: 3899,
    duration: '2-3 hours',
    category: 'Life Events',
    description: 'Engagement ceremony blessing',
    includes: ['Priest services', 'Engagement rituals', 'Prasadam'],
    requirements: ['Couple present', 'Rings', 'Flowers', 'Sweets']
  },
  {
    id: 'godh-bharai-puja',
    name: 'Godh Bharai Puja',
    price: 3299,
    duration: '2-3 hours',
    category: 'Life Events',
    description: 'Baby shower ceremony with blessings',
    includes: ['Priest services', 'Ceremony materials', 'Prasadam'],
    requirements: ['Pregnant woman present', 'Fruits', 'Clothes', 'Flowers']
  },

  // Business & Professional Pujas
  {
    id: 'office-opening-puja',
    name: 'Office Opening / New Business Puja',
    price: 3899,
    duration: '2-3 hours',
    category: 'Business',
    description: 'New business/office inauguration ceremony',
    includes: ['Priest services', 'Business blessing materials', 'Prasadam'],
    requirements: ['Office keys', 'Ganesha idol', 'Flowers', 'Sweets']
  },
  {
    id: 'bhoomi-puja',
    name: 'Bhoomi Puja',
    price: 3299,
    duration: '2-3 hours',
    category: 'Business',
    description: 'Land/ground breaking ceremony',
    includes: ['Priest services', 'Ground blessing materials', 'Prasadam'],
    requirements: ['Land documents', 'Spade', 'Coconut', 'Flowers']
  },

  // Special Occasion Pujas
  {
    id: 'punyahavachanam',
    name: 'Punyahavachanam',
    price: 2299,
    duration: '1-2 hours',
    category: 'Special',
    description: 'Purification and sanctification ritual',
    includes: ['Priest services', 'Purification materials', 'Holy water'],
    requirements: ['Kalash', 'Mango leaves', 'Flowers', 'Rice']
  },
  {
    id: 'akshaya-tritiya',
    name: 'Akshaya Tritiya',
    price: 3299,
    duration: '2-3 hours',
    category: 'Special',
    description: 'Akshaya Tritiya festival puja for prosperity',
    includes: ['Priest services', 'Festival materials', 'Prasadam'],
    requirements: ['Gold item', 'Yellow flowers', 'Sweets', 'Fruits']
  },
  {
    id: 'ayudha-puja',
    name: 'Ayudha Puja',
    price: 2899,
    duration: '1-2 hours',
    category: 'Special',
    description: 'Tools and instruments worship',
    includes: ['Priest services', 'Blessing materials', 'Prasadam'],
    requirements: ['Tools/instruments', 'Flowers', 'Fruits', 'Incense']
  },
  {
    id: 'chatti-shashti-puja',
    name: 'Chatti / Shashti Puja',
    price: 3299,
    duration: '2-3 hours',
    category: 'Special',
    description: 'Sixth day after birth celebration',
    includes: ['Priest services', 'Ceremony materials', 'Prasadam'],
    requirements: ['Baby present', 'Flowers', 'Sweets', 'Fruits']
  },
  {
    id: 'dhanteras-puja',
    name: 'Dhanteras Puja',
    price: 3299,
    duration: '1-2 hours',
    category: 'Special',
    description: 'Dhanteras festival wealth worship',
    includes: ['Priest services', 'Dhanteras materials', 'Prasadam'],
    requirements: ['Silver/gold item', 'Diyas', 'Flowers', 'Sweets']
  },
  {
    id: 'karwa-chauth-puja',
    name: 'Karwa Chauth Puja',
    price: 2299,
    duration: '1-2 hours',
    category: 'Special',
    description: 'Karwa Chauth fasting ritual',
    includes: ['Priest services', 'Puja materials', 'Prasadam'],
    requirements: ['Karwa (pot)', 'Sieve', 'Flowers', 'Sweets']
  },
  {
    id: 'teej-hartalika-puja',
    name: 'Teej / Hartalika Teej Puja',
    price: 2299,
    duration: '2-3 hours',
    category: 'Special',
    description: 'Teej festival puja for marital bliss',
    includes: ['Priest services', 'Festival materials', 'Prasadam'],
    requirements: ['Green bangles', 'Mehendi', 'Flowers', 'Sweets']
  },
  {
    id: 'mata-ki-chowki',
    name: 'Mata ki Chowki',
    price: 8299,
    duration: '4-6 hours',
    category: 'Special',
    description: 'Divine mother worship with bhajans',
    includes: ['Priest services', 'Musical arrangements', 'Prasadam', 'Decorations'],
    requirements: ['Sound system', 'Seating arrangement', 'Flowers', 'Fruits']
  },
  {
    id: 'gauri-puja',
    name: 'Gauri Puja',
    price: 2899,
    duration: '2-3 hours',
    category: 'Special',
    description: 'Goddess Gauri worship',
    includes: ['Priest services', 'Puja materials', 'Prasadam'],
    requirements: ['Yellow flowers', 'Turmeric', 'Fruits', 'Sweets']
  },
  {
    id: 'saraswati-puja',
    name: 'Saraswati Puja',
    price: 3299,
    duration: '2-3 hours',
    category: 'Special',
    description: 'Goddess Saraswati worship for knowledge',
    includes: ['Priest services', 'Puja materials', 'Prasadam'],
    requirements: ['Books', 'White flowers', 'Fruits', 'Sweets']
  },

  // Shiva Pujas
  {
    id: 'rudrabhishekam',
    name: 'Rudrabhishekam',
    price: 3299,
    duration: '2-3 hours',
    category: 'Shiva',
    description: 'Lord Shiva abhishekam with Rudra mantras',
    includes: ['Priest services', 'Abhishekam materials', 'Prasadam'],
    requirements: ['Shiva lingam', 'Milk', 'Honey', 'Flowers']
  },
  {
    id: 'laghu-rudrabhishekam',
    name: 'Laghu Rudrabhishekam',
    price: 11799,
    duration: '4-5 hours',
    category: 'Shiva',
    description: 'Elaborate Rudra abhishekam ceremony',
    includes: ['Multiple priests', 'Complete abhishekam setup', 'Prasadam'],
    requirements: ['Shiva lingam', 'Various abhishekam items', 'Flowers', 'Fruits']
  },
  {
    id: 'maha-shivaratri-puja',
    name: 'Maha Shivaratri Rudrabhisheka Puja',
    price: 3299,
    duration: '4-6 hours',
    category: 'Shiva',
    description: 'Special Maha Shivaratri night worship',
    includes: ['Priest services', 'Night puja materials', 'Prasadam'],
    requirements: ['Shiva lingam', 'Milk', 'Bel leaves', 'Flowers']
  },
  {
    id: 'maha-shivaratri-mrityunjaya',
    name: 'Maha Shivaratri Rudrabhisheka with Mrityunjaya Homa',
    price: 6299,
    duration: '6-8 hours',
    category: 'Shiva',
    description: 'Shivaratri puja with Mrityunjaya fire ritual',
    includes: ['Priest services', 'Homa materials', 'Complete setup', 'Prasadam'],
    requirements: ['Shiva lingam', 'Homa kund', 'Ghee', 'Flowers']
  },

  // Navagraha & Astrological Pujas
  {
    id: 'navagraha-puja-homa',
    name: 'Navagraha Puja and Homa',
    price: 8899,
    duration: '4-5 hours',
    category: 'Navagraha',
    description: 'Nine planets worship with fire ritual',
    includes: ['Priest services', 'Navagraha setup', 'Homa materials', 'Prasadam'],
    requirements: ['Navagraha yantra', 'Nine different flowers', 'Ghee', 'Fruits']
  },
  {
    id: 'moola-nakshatra-shanti',
    name: 'Moola (Gand Mool) Nakshatra Shanti Puja',
    price: 7299,
    duration: '3-4 hours',
    category: 'Navagraha',
    description: 'Moola nakshatra dosha removal puja',
    includes: ['Priest services', 'Shanti materials', 'Prasadam'],
    requirements: ['Birth details', 'Flowers', 'Fruits', 'Ghee']
  },
  {
    id: 'moola-nakshatra-27000-japa',
    name: 'Moola Nakshatra Shanti Puja with 27000 Japa',
    price: 14799,
    duration: '6-8 hours',
    category: 'Navagraha',
    description: 'Intensive Moola nakshatra shanti with 27000 mantras',
    includes: ['Multiple priests', 'Extended japa', 'Complete materials', 'Prasadam'],
    requirements: ['Birth details', 'Extended time availability', 'Flowers', 'Fruits']
  },
  {
    id: 'moola-nakshatra-81000-japa',
    name: 'Moola Nakshatra Shanti Puja with 81000 Japa',
    price: 24799,
    duration: '8-12 hours',
    category: 'Navagraha',
    description: 'Most elaborate Moola nakshatra shanti with 81000 mantras',
    includes: ['Multiple priests', 'Full day ceremony', 'Complete setup', 'Meals'],
    requirements: ['Birth details', 'Full day availability', 'Large space', 'Extensive materials']
  },

  // Ancestral & Memorial Pujas
  {
    id: 'shradha',
    name: 'Shradha',
    price: 4299,
    duration: '3-4 hours',
    category: 'Ancestral',
    description: 'Ancestral worship and offering ceremony',
    includes: ['Priest services', 'Shradha materials', 'Pinda daan', 'Prasadam'],
    requirements: ['Ancestor details', 'Black sesame', 'Rice', 'Fruits']
  },
  {
    id: '11th-day-puja',
    name: '11th Day Puja Rituals',
    price: 7299,
    duration: '4-6 hours',
    category: 'Ancestral',
    description: 'Eleventh day after death rituals',
    includes: ['Priest services', 'Complete ritual setup', 'Feeding arrangements'],
    requirements: ['Deceased details', 'White cloth', 'Rice', 'Donations']
  },
  {
    id: 'pitra-paksha-puja',
    name: 'Pitra Paksha Puja',
    price: 3299,
    duration: '2-3 hours',
    category: 'Ancestral',
    description: 'Ancestral fortnight worship',
    includes: ['Priest services', 'Pitra paksha materials', 'Prasadam'],
    requirements: ['Ancestor details', 'Black sesame', 'Rice', 'Fruits']
  },

  // Special Homas
  {
    id: 'chandi-patha-homa',
    name: 'Chandi Patha and Homa',
    price: 24799,
    duration: '8-12 hours',
    category: 'Homa',
    description: 'Elaborate Chandi path with fire ritual',
    includes: ['Multiple priests', 'Complete Chandi path', 'Grand homa setup', 'Meals'],
    requirements: ['Large space', 'Full day availability', 'Extensive materials', 'Homa kund']
  }
];

export const pujaCategories = [
  'All',
  'Ganesha',
  'Satyanarayana',
  'Lakshmi',
  'Durga',
  'Griha Pravesha',
  'Vastu',
  'Life Events',
  'Business',
  'Special',
  'Shiva',
  'Navagraha',
  'Ancestral',
  'Homa'
];