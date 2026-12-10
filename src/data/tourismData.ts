export type AttractionCategory =
  | 'Heritage & Museums'
  | 'Nature & Eco-Adventure'
  | 'Landmarks & Bridges'
  | 'Culture & Worship'
  | 'Food & Markets';

export interface TourismAttraction {
  id: string;
  name: string;
  category: AttractionCategory;
  barangay: string;
  address: string;
  lat: number;
  lng: number;
  image: string;
  imageCredit: string;
  tagline: string;
  description: string;
  highlights: string[];
  hours: string;
  admission: string;
  pujRoutes: string[];
  howToGetThere: string;
  bestTime: string;
}

export interface ButuanFestival {
  id: string;
  name: string;
  schedule: string;
  location: string;
  image: string;
  imageCredit: string;
  summary: string;
  highlights: string;
}

export interface LocalFoodItem {
  id: string;
  name: string;
  type: string;
  whereToFind: string;
  image: string;
  description: string;
}

export interface TourismItinerary {
  id: string;
  duration: string;
  title: string;
  bestFor: string;
  stops: string[];
  summary: string;
}

export interface ConsolidatedArticle {
  id: string;
  title: string;
  topic: 'Heritage' | 'Nature' | 'Festivals' | 'Food' | 'Travel Guide';
  source: string;
  url: string;
  isInternal?: boolean;
  readSummary: string;
  keyTakeaway: string;
}

export const tourismAttractions: TourismAttraction[] = [
  {
    id: 'national-museum-butuan',
    name: 'National Museum of the Philippines – Butuan',
    category: 'Heritage & Museums',
    barangay: 'Doongan',
    address: 'Doongan Rd (near Butuan City Hall), Brgy. Doongan, Butuan City',
    lat: 8.9571,
    lng: 125.5284,
    image: 'images/tourism/national-museum.jpg',
    imageCredit: 'Paolobon140 / Wikimedia Commons (CC BY-SA 4.0)',
    tagline: 'Eastern-Northern Mindanao archaeological & cultural flagship museum',
    description:
      'Houses Butuan’s archaeological, ethnological, and fine arts collections—including ancient gold ornaments, Ming-era trade ceramics, traditional Lumad textiles, and exhibits explaining pre-colonial Rajahnate maritime trade.',
    highlights: [
      'Pre-colonial gold jewelry & tradeware galleries',
      'Ethnographic exhibits of Manobo, Higaonon & Mamanwa heritage',
      'Right beside Butuan City Hall complex',
    ],
    hours: 'Tue–Sun, 9:00 AM – 5:00 PM (Closed Mondays)',
    admission: 'Free Admission',
    pujRoutes: ['R2', 'R4', 'R5', 'R7'],
    howToGetThere:
      'Take R2, R4, R5, or R7 going to City Hall / Doongan; short walk from City Hall Complex.',
    bestTime: 'Morning (9:00–11:30 AM)',
  },
  {
    id: 'balangay-shrine-museum',
    name: 'Balangay Shrine Museum (Archaeological Site)',
    category: 'Heritage & Museums',
    barangay: 'Libertad',
    address: '6th St., Sitio Ambangan, Brgy. Libertad, Butuan City',
    lat: 8.9498,
    lng: 125.5023,
    image: 'images/tourism/balangay-planks.jpg',
    imageCredit: 'Lee / Wikimedia Commons (CC BY 2.0)',
    tagline: 'Original excavation site of the ancient Butuan wooden plank boats',
    description:
      'Preserves the remains of pre-colonial edge-pegged wooden plank boats (balangays) excavated in Libertad in the 1970s—declared National Cultural Treasures and proving Butuan was a major Southeast Asian maritime hub.',
    highlights: [
      'In-situ preserved ancient Balangay hull remains',
      'Associated Sung & Ming ceramics and burial artifacts',
      'Quiet heritage compound in Barangay Libertad',
    ],
    hours: 'Tue–Sun, 8:30 AM – 4:30 PM (Closed Mondays)',
    admission: 'Free Admission',
    pujRoutes: ['R1', 'R2', 'R3'],
    howToGetThere:
      'Take R1, R2, or R3 to Libertad Crossing, then ride a short tricycle/motorela to Sitio Ambangan.',
    bestTime: 'Morning to early afternoon',
  },
  {
    id: 'banza-church-ruins',
    name: 'Banza Church Ruins (1625)',
    category: 'Heritage & Museums',
    barangay: 'Banza',
    address: 'Brgy. Banza (near Agusan River bank), Butuan City',
    lat: 8.9721,
    lng: 125.5579,
    image: 'images/tourism/banza-ruins.jpg',
    imageCredit: 'Historyadororig / Wikimedia Commons (CC BY-SA 3.0)',
    tagline: '17th-century Recollect stone bell tower wrapped in a giant balete tree',
    description:
      'Built by Augustinian Recollect missionaries in the early 1600s and burned by raiders in 1753, the moss-covered bell tower is dramatically embraced by the massive roots of an ancient banyan (balete) tree.',
    highlights: [
      'Oldest stone church ruins in Mindanao',
      'Iconic giant balete tree intertwining with coral-stone walls',
      'Close to the historic Banza palagsing makers',
    ],
    hours: 'Open daily (daylight hours)',
    admission: 'Free / Optional donation',
    pujRoutes: ['R3', 'R4', 'R5'],
    howToGetThere:
      'Take R3, R4, or R5 heading east past Magsaysay Bridge to Baan Viaduct / Banza junction, then take a short tricycle.',
    bestTime: 'Early morning or late afternoon golden hour',
  },
  {
    id: 'bood-promontory',
    name: 'Bood Promontory & Eco-Park',
    category: 'Nature & Eco-Adventure',
    barangay: 'Pinamanculan',
    address: 'Brgy. Pinamanculan, Butuan City',
    lat: 8.9547,
    lng: 125.4795,
    image: 'images/tourism/bood-promontory.jpg',
    imageCredit: 'Historyadororig / Wikimedia Commons (CC BY-SA 3.0)',
    tagline: 'Hilltop heritage monument & breezy sunset eco-park overlooking Masao',
    description:
      'A serene elevated heritage park overlooking the mouth of the Agusan River and Butuan Bay. Local tradition associates the promontory with early 1521 Spanish contact and Easter commemoration, surrounded by shady trails and viewing decks.',
    highlights: [
      'Historic cross monument & heritage markers',
      'Panoramic sunset views toward Butuan Bay & Masao',
      'Peaceful forested picnic park',
    ],
    hours: 'Daily, 6:00 AM – 6:00 PM',
    admission: 'Minimal environmental fee',
    pujRoutes: ['R1', 'R2'],
    howToGetThere:
      'Take R1 or R2 to Bancasi / Libertad highway, then hire a habal-habal or tricycle to Brgy. Pinamanculan.',
    bestTime: 'Late afternoon (4:00–5:45 PM) for sunset',
  },
  {
    id: 'mount-mayapay',
    name: 'Mount Mayapay (675 MASL)',
    category: 'Nature & Eco-Adventure',
    barangay: 'Bonbon / Nong-nong',
    address: 'Communication Tower Jump-off, Brgy. Bonbon, Butuan City',
    lat: 8.8592,
    lng: 125.4688,
    image: 'images/tourism/butuan-aerial.jpg',
    imageCredit: 'Wolfgang Hägele / Wikimedia Commons (CC BY-SA 4.0)',
    tagline: 'Butuan’s iconic flat-topped mountain & sunrise hiking landmark',
    description:
      'Rising 675 meters above sea level on the southwestern rim of Butuan, Mt. Mayapay is famous for its unmistakable plateau-like summit and sweeping 360-degree views of the Agusan River valley and Butuan Bay.',
    highlights: [
      '3–4 hour moderate day-hike or overnight summit camp',
      'Cool ridge breezes and panoramic views of Butuan City',
      'Named after ancient Majapahit maritime lore',
    ],
    hours: 'Day hikes start 5:00–6:00 AM (register with local guides)',
    admission: 'Barangay registration & local guide fee',
    pujRoutes: ['R1', 'R2'],
    howToGetThere:
      'Ride R1 or R2 to Libertad / Bonbon junction, then take a habal-habal up to the Tower jump-off.',
    bestTime: 'Dry months (Feb–Sep), early morning start',
  },
  {
    id: 'delta-discovery-park',
    name: 'Delta Discovery Park',
    category: 'Nature & Eco-Adventure',
    barangay: 'Bonbon',
    address: 'Purok 7 Ugabang, Brgy. Bonbon, Butuan City',
    lat: 8.8855,
    lng: 125.4958,
    image: 'images/tourism/butuan-sunset.jpg',
    imageCredit: 'FSUUpedia Restore Division / Wikimedia Commons (CC BY-SA 4.0)',
    tagline: '1.3 km ridge zipline, ATV trails & hillside adventure resort',
    description:
      'Nestled on the foothills of Mt. Mayapay in Barangay Bonbon, Delta Discovery Park is Butuan’s flagship outdoor adventure park featuring a 1.3-kilometer zipline, 400-meter dual zipline, ATV courses, horseback riding, and a hilltop pool.',
    highlights: [
      '1.3 km single zipline & 400 m dual zipline',
      'ATV off-road trails & swimming pool overlooking the city',
      'Family-friendly hillside cottages and viewing deck',
    ],
    hours: 'Daily, 8:00 AM – 5:00 PM',
    admission: 'Entrance + per-activity rates',
    pujRoutes: ['R1', 'R2'],
    howToGetThere:
      'From Robinsons or Libertad (R1/R2), hire a tricycle, habal-habal, or private vehicle (~20 mins up Bonbon Rd).',
    bestTime: 'Morning (8:00–11:00 AM) for clear valley views',
  },
  {
    id: 'guingona-park',
    name: 'Guingona Park & Shrine of the Philippine Flag',
    category: 'Culture & Worship',
    barangay: 'San Ignacio (Brgy. 15)',
    address: 'J.C. Aquino Ave cor. R. Calo St., Downtown Butuan City',
    lat: 8.9478,
    lng: 125.5435,
    image: 'images/tourism/guingona-park.jpg',
    imageCredit: 'Thrifty Look / Wikimedia Commons (CC BY 2.0)',
    tagline: 'Historic town plaza where the Philippine Flag first flew in Mindanao',
    description:
      'Shaded by century-old acacia trees in the heart of downtown Butuan, Guingona Park hosts the Mindanao Shrine of the Philippine Flag—commemorating the first formal raising of the Philippine flag in Mindanao on January 17, 1899.',
    highlights: [
      'Mindanao Shrine of the Philippine Flag (Jan 17, 1899 marker)',
      'Adjacent to St. Joseph Cathedral & FSUU (Urios)',
      'Lively evening civic square & festival venue',
    ],
    hours: 'Open 24 hours',
    admission: 'Free',
    pujRoutes: ['R1', 'R2', 'R3', 'R4', 'R5'],
    howToGetThere:
      'Directly served by R1, R2, R3, R4, and R5—tell the driver “Plaza / FSUU, lugar lang!”',
    bestTime: 'Late afternoon and early evening',
  },
  {
    id: 'st-joseph-cathedral',
    name: 'St. Joseph Cathedral & Diocesan Liturgical Museum',
    category: 'Culture & Worship',
    barangay: 'San Ignacio (Brgy. 15)',
    address: 'Across Guingona Park, Downtown Butuan City',
    lat: 8.9482,
    lng: 125.5442,
    image: 'images/tourism/st-joseph-cathedral.jpg',
    imageCredit: 'FSUUpedia Restore Division / Wikimedia Commons (CC BY-SA 3.0)',
    tagline: 'Seat of the Diocese of Butuan & center of the May 19 City Fiesta',
    description:
      'Facing historic Guingona Park, the Cathedral of St. Joseph is the spiritual heart of Butuan City and focal point of the annual May 19 Balangay/St. Joseph City Fiesta. Nearby sits the Diocesan Liturgical Museum displaying centuries-old ecclesiastical heritage.',
    highlights: [
      'Historic cathedral facade illuminated at night',
      'Centerpiece of May 19 Fiesta celebrations',
      'Walking distance to FSUU & Butuan River Park',
    ],
    hours: 'Daily, 6:00 AM – 7:00 PM',
    admission: 'Free',
    pujRoutes: ['R1', 'R2', 'R3', 'R4', 'R5'],
    howToGetThere:
      'Ride R1, R2, R3, R4, or R5 straight to Plaza / Cathedral downtown.',
    bestTime: 'Morning mass or evening facade lighting',
  },
  {
    id: 'macapagal-bridge',
    name: 'Diosdado Macapagal Bridge',
    category: 'Landmarks & Bridges',
    barangay: 'Pangabugan / Mahay',
    address: 'Mayor Democrito D. Plaza II Ave, Butuan City',
    lat: 8.9182,
    lng: 125.5529,
    image: 'images/tourism/macapagal-bridge.jpg',
    imageCredit: 'kbraner / Wikimedia Commons (CC BY-SA 3.0)',
    tagline: 'Longest cable-stayed bridge in Mindanao spanning the Agusan River',
    description:
      'Stretching 908 meters across the mighty Agusan River, the Diosdado Macapagal Bridge is Butuan’s signature modern engineering landmark—connecting southern residential corridors with Mahay, Tiniwisan, and CSU Ampayon.',
    highlights: [
      'Longest cable-stayed bridge in Mindanao (908 m)',
      'Iconic twin-pylon silhouette across the Agusan River',
      'Scenic sunrise and dusk drive along the bypass avenue',
    ],
    hours: 'Open 24 hours',
    admission: 'Free',
    pujRoutes: ['R6', 'R14'],
    howToGetThere:
      'Served directly by R6 (Maguinda) and R14 (Robinsons–Ampayon via Macapagal Bridge).',
    bestTime: 'Sunrise or golden hour (5:00–6:00 PM)',
  },
  {
    id: 'agusan-river-park',
    name: 'Agusan Riverfront & Magsaysay Bridge',
    category: 'Landmarks & Bridges',
    barangay: 'Baan Riverside / Downtown',
    address: 'G. Flores Ave / Magsaysay Bridge Promenade, Butuan City',
    lat: 8.9493,
    lng: 125.5503,
    image: 'images/tourism/agusan-river.jpg',
    imageCredit: 'FSUUpedia Restore Division / Wikimedia Commons (CC BY-SA 4.0)',
    tagline: 'Mindanao’s third-largest river & historic waterway of ancient Butuan',
    description:
      'The Agusan River shaped Butuan’s rise as an ancient gold and timber trading center. Stroll along the Butuan River Park promenade near Magsaysay Bridge—and catch the vibrant fluvial procession and baroto races every July during the Abayan Festival.',
    highlights: [
      'Riverside promenade and sunset views at Magsaysay Bridge',
      'Venue of the annual Abayan Festival fluvial parade',
      'Connects downtown directly to Baan & east Butuan',
    ],
    hours: 'Open daily',
    admission: 'Free',
    pujRoutes: ['R2', 'R3', 'R4', 'R5'],
    howToGetThere:
      'Take R2 to Butuan River Park or R3/R4/R5 across Magsaysay Bridge.',
    bestTime: '4:30–6:30 PM for river breeze & sunset',
  },
  {
    id: 'masao-coast',
    name: 'Masao Beach & Historic Coastal Strip',
    category: 'Nature & Eco-Adventure',
    barangay: 'Masao',
    address: 'Brgy. Masao, Butuan City (facing Butuan Bay)',
    lat: 8.9992,
    lng: 125.4901,
    image: 'images/tourism/masao-coast.jpg',
    imageCredit: 'FSUUpedia Restore Division / Wikimedia Commons (CC BY-SA 4.0)',
    tagline: 'Coastal sunsets on Butuan Bay & fresh seaside seafood cottages',
    description:
      'Located at the northwestern edge of Butuan City facing Butuan Bay, Barangay Masao offers relaxed seaside cottages, coastal sunsets, and local fishermen’s catch—often paired with a visit to nearby Bood Promontory.',
    highlights: [
      'Open sunset views over Butuan Bay',
      'Local coastal cottages & fresh grilled seafood',
      'Easy half-day combo with Bood Promontory & Balangay Shrine',
    ],
    hours: 'Open daily',
    admission: 'Minimal cottage/resort entrance',
    pujRoutes: ['R1', 'R2'],
    howToGetThere:
      'Take R1/R2 to Libertad or Bancasi, then ride a tricycle/multicab heading north to Brgy. Masao.',
    bestTime: 'Late afternoon for bay sunset',
  },
  {
    id: 'city-hall-complex',
    name: 'Butuan City Hall Complex & Night Lights',
    category: 'Landmarks & Bridges',
    barangay: 'Doongan',
    address: 'J.P. Rosales Ave, Brgy. Doongan, Butuan City',
    lat: 8.9557,
    lng: 125.5289,
    image: 'images/tourism/city-hall-night.jpg',
    imageCredit: 'FSUUpedia Restore Division / Wikimedia Commons (CC BY-SA 3.0)',
    tagline: 'Civic landmark, evening jogging grounds & Balangay Festival stage',
    description:
      'More than the seat of local government, the spacious City Hall grounds in Doongan come alive at dusk with joggers, families, cultural night markets, and grand concerts during Balangay Festival and Adlaw Hong Butuan.',
    highlights: [
      'Wide illuminated civic plaza & fountain lawn',
      'Steps away from National Museum – Butuan',
      'Major hub for city concerts and fireworks displays',
    ],
    hours: 'Grounds open daily until evening',
    admission: 'Free',
    pujRoutes: ['R2', 'R4', 'R5', 'R7'],
    howToGetThere:
      'Direct via R2, R4, R5, or R7—tell the driver “City Hall, lugar lang!”',
    bestTime: '6:00–9:00 PM',
  },
  {
    id: 'palagsing-langihan-food',
    name: 'Palagsing Makers & Langihan Public Market',
    category: 'Food & Markets',
    barangay: 'Langihan / Banza',
    address: 'Langihan Public Market & Brgy. Banza, Butuan City',
    lat: 8.9616,
    lng: 125.5349,
    image: 'images/tourism/palagsing.jpg',
    imageCredit: 'Wikimedia Commons (CC BY-SA 4.0)',
    tagline: 'Home of Butuan’s signature lumbia sago delicacy & fresh market eats',
    description:
      'Sample freshly steamed palagsing—made from lumbia (sago palm) starch, grated young coconut, and brown sugar wrapped in banana leaves—at Langihan Public Market or straight from traditional Banza kitchens alongside Caraga tropical fruits.',
    highlights: [
      'Authentic freshly steamed palagsing (best enjoyed warm or with hot sikwate)',
      'Fresh Agusan produce, native kakanin & pasalubong stalls',
      'Adjacent to Langihan Integrated Bus & Jeepney Terminal',
    ],
    hours: 'Daily, 5:00 AM – 6:00 PM (best selection in the morning)',
    admission: 'Free (palagsing ~₱10–₱15/pc)',
    pujRoutes: ['R2', 'R4', 'R5'],
    howToGetThere:
      'Direct via R2, R4, or R5 straight to Langihan Public Market.',
    bestTime: 'Morning (7:00–10:00 AM)',
  },
  {
    id: 'magsaysay-bridge-view',
    name: 'Magsaysay Bridge & Historic Timber City Crossing',
    category: 'Landmarks & Bridges',
    barangay: 'Baan Riverside',
    address: 'J.C. Aquino Ave / Agusan River Crossing, Butuan City',
    lat: 8.9479,
    lng: 125.5522,
    image: 'images/tourism/magsaysay-bridge.jpg',
    imageCredit: 'Lucky Ambago Purok Otso / Wikimedia Commons (CC BY-SA 4.0)',
    tagline: 'Iconic steel-truss river crossing linking downtown to east Butuan',
    description:
      'One of Butuan’s most recognizable historic crossings over the Agusan River, Magsaysay Bridge connects old downtown (Poblacion) to Baan, Banza, and the Pan-Philippine Highway toward Ampayon and Surigao.',
    highlights: [
      'Classic steel-truss river silhouette at sunset',
      'Gateway toward Banza Church Ruins & CSU Ampayon',
      'Overlooks the Agusan River boat corridor',
    ],
    hours: 'Open 24 hours',
    admission: 'Free',
    pujRoutes: ['R3', 'R4', 'R5'],
    howToGetThere:
      'Crossed directly by R3, R4, and R5 heading between downtown and Ampayon.',
    bestTime: 'Late afternoon sunset',
  },
];

export const butuanFestivals: ButuanFestival[] = [
  {
    id: 'kahimunan',
    name: 'Kahimunan Festival',
    schedule: '3rd Sunday of January',
    location: 'Brgy. Libertad & Downtown Butuan',
    image: 'images/tourism/kahimunan-festival.jpg',
    imageCredit: 'FSUUpedia Restore Division / Wikimedia Commons (CC BY-SA 3.0)',
    summary:
      'Butuan’s vibrant Sinulog-inspired celebration honoring Sr. Santo Niño. “Kahimunan” is a Lumad word meaning gathering for thanksgiving—blending Manobo/Lumad rhythms with Catholic devotion.',
    highlights:
      'Street-dancing competitions, colorful tribal contingents, novena masses at Sto. Niño Parish in Libertad, and city-wide fiestas.',
  },
  {
    id: 'balangay',
    name: 'Balangay Festival',
    schedule: 'Month of May (Feast Day: May 19)',
    location: 'City Hall Complex, Guingona Park & St. Joseph Cathedral',
    image: 'images/tourism/city-hall-night.jpg',
    imageCredit: 'FSUUpedia Restore Division / Wikimedia Commons (CC BY-SA 3.0)',
    summary:
      'Butuan’s grandest annual cultural and religious celebration honoring Patron Saint Joseph and the city’s ancient pre-colonial Balangay seafaring ancestors.',
    highlights:
      'Balangay float parades, Mutya Hong Butuan pageant, trade & food fairs, cultural concerts, and May 19 Fiesta celebrations.',
  },
  {
    id: 'abayan',
    name: 'Abayan Festival',
    schedule: 'Last Sunday of July',
    location: 'Agusan River & Butuan River Park',
    image: 'images/tourism/agusan-river.jpg',
    imageCredit: 'FSUUpedia Restore Division / Wikimedia Commons (CC BY-SA 4.0)',
    summary:
      'A colorful riverine festival honoring St. Anne, patroness of the Agusan River, celebrating the waterway that sustained Butuan communities for centuries.',
    highlights:
      'Decorated fluvial procession along the Agusan River, traditional baroto (boat) races, and riverside cultural programs.',
  },
  {
    id: 'adlaw-hong-butuan',
    name: 'Adlaw Hong Butuan & Palagsing Festival',
    schedule: 'August 2 (Annual Charter Day)',
    location: 'City Hall Grounds, Banza & Major Malls',
    image: 'images/tourism/palagsing-festival.jpg',
    imageCredit: 'Wikimedia Commons (CC BY-SA 4.0)',
    summary:
      'Marks Butuan City’s Charter Day anniversary alongside the Palagsing Festival—showcasing local civic pride, arts, and Butuan’s signature native sago delicacy.',
    highlights:
      'Charter Day civic parade, Gawad awards, street dances, culinary showcases, and giant palagsing tastings.',
  },
];

export const butuanFoodAndCrafts: LocalFoodItem[] = [
  {
    id: 'palagsing',
    name: 'Palagsing',
    type: 'Signature Delicacy',
    whereToFind: 'Brgy. Banza, Langihan Market & pasalubong shops',
    image: 'images/tourism/palagsing.jpg',
    description:
      'Butuan’s iconic kakanin made from lumbia (sago palm) starch, grated young coconut, and brown sugar wrapped in banana leaves and boiled—chewy, lightly sweet, and best paired with hot sikwate (native chocolate).',
  },
  {
    id: 'laksoy',
    name: 'Laksoy (Nipa Palm Wine)',
    type: 'Traditional Brew',
    whereToFind: 'Brgy. Babag, Banza & riverside communities',
    image: 'images/tourism/agusan-river.jpg',
    description:
      'A traditional clear liquor distilled from fermented nipa palm sap harvested along Butuan’s estuarine waterways—a centuries-old craft still practiced by riverfront families.',
  },
  {
    id: 'river-bay-seafood',
    name: 'Agusan River & Butuan Bay Seafood',
    type: 'Local Dining',
    whereToFind: 'Brgy. Masao, M. Calo St. & downtown grill houses',
    image: 'images/tourism/masao-coast.jpg',
    description:
      'Freshly caught kinilaw (vinegar-cured fish with biasong & ginger), grilled tuna panga, freshwater hito (catfish), and tilapia served at coastal Masao cottages and downtown eateries.',
  },
  {
    id: 'lumad-crafts',
    name: 'Butuanon & Lumad Heritage Crafts',
    type: 'Artisan Pasalubong',
    whereToFind: 'National Museum gift desk, trade fairs & downtown malls',
    image: 'images/tourism/national-museum.jpg',
    description:
      'Handwoven abaca and beaded accessories inspired by Manobo and Higaonon artistry, alongside miniature Balangay wooden boat carvings celebrating Butuan’s maritime legacy.',
  },
];

export const suggestedItineraries: TourismItinerary[] = [
  {
    id: 'day-1-heritage',
    duration: '1 Day',
    title: 'Butuan Heritage, Museums & Riverfront Express',
    bestFor: 'First-time visitors & business travelers',
    stops: [
      'National Museum – Butuan (Doongan)',
      'Balangay Shrine Museum (Libertad)',
      'Lunch + Palagsing tasting downtown',
      'Guingona Park & St. Joseph Cathedral',
      'Banza Church Ruins (1625)',
      'Sunset at Magsaysay / Macapagal Bridge',
    ],
    summary:
      'Covers Butuan’s top pre-colonial & Spanish-era landmarks in a single relaxed loop accessible by multicab (R1–R5).',
  },
  {
    id: 'day-2-nature',
    duration: '2 Days',
    title: 'Heritage + Eco-Adventure & Bay Sunset',
    bestFor: 'Weekend travelers, barkadas & families',
    stops: [
      'Day 1: National Museum, Balangay Shrine, Guingona Park & Banza Ruins',
      'Day 2 AM: Delta Discovery Park zipline & ATV (or Mt. Mayapay sunrise hike)',
      'Day 2 PM: Bood Promontory Eco-Park & Masao Beach seafood sunset',
    ],
    summary:
      'Pairs Butuan’s deep archaeological story with Bonbon highland thrills and coastal sunsets over Butuan Bay.',
  },
  {
    id: 'day-3-caraga',
    duration: '3 Days',
    title: 'Butuan + Caraga Regional Gateway',
    bestFor: 'Mindanao explorers flying into Bancasi (BXU)',
    stops: [
      'Days 1–2: Complete Butuan City heritage, food & Bonbon adventure',
      'Day 3: Side-trip to Nasipit/Carmen beaches, Cabadbaran heritage houses, or onward bus to Surigao/Siargao',
    ],
    summary:
      'Uses Butuan City (Bancasi Airport BXU) as the convenient urban base for exploring Agusan del Norte and Caraga Region XIII.',
  },
];

export const consolidatedArticles: ConsolidatedArticle[] = [
  {
    id: 'art-nm-butuan',
    title: 'National Museum of the Philippines – Butuan Regional Museum Guide',
    topic: 'Heritage',
    source: 'National Museum of the Philippines',
    url: 'https://www.nationalmuseum.gov.ph',
    readSummary:
      'Official overview of the Eastern-Northern Mindanao Regional Museum in Doongan—archaeological Balangay artifacts, pre-colonial goldwork, and free visitor admission (Tue–Sun).',
    keyTakeaway: 'Free entry Tue–Sun, 9 AM–5 PM; closed Mondays.',
  },
  {
    id: 'art-cgb-tourism',
    title: 'City Government of Butuan — Official Tourism & Cultural Affairs Portal',
    topic: 'Travel Guide',
    source: 'City Government of Butuan (butuan.gov.ph)',
    url: 'https://www.butuan.gov.ph',
    readSummary:
      'Official municipal advisories, Balangay Festival schedules, heritage site updates, and tourism accreditation announcements from Butuan City Hall.',
    keyTakeaway: 'Official LGU source for event calendars & advisories.',
  },
  {
    id: 'art-balangay-history',
    title: 'The Ancient Butuan Balangay Boats & Pre-Colonial Rajahnate Trade',
    topic: 'Heritage',
    source: 'Wikipedia / Archaeological Archive',
    url: 'https://en.wikipedia.org/wiki/Balangay',
    readSummary:
      'How 1970s excavations in Barangay Libertad uncovered edge-pegged wooden boats dating back over a millennium, reshaping Philippine pre-colonial maritime history.',
    keyTakeaway: 'Declared National Cultural Treasures; oldest plank boats in SE Asia.',
  },
  {
    id: 'art-mayapay',
    title: 'Mount Mayapay (675 MASL) — Trailhead, Difficulty & Hiking Guide',
    topic: 'Nature',
    source: 'Pinoy Mountaineer',
    url: 'https://www.pinoymountaineer.com/2008/09/mt-mayapay-675.html',
    readSummary:
      'Detailed hiking breakdown from the Barangay Bonbon communication tower jump-off to the signature table-top summit overlooking the Agusan River valley.',
    keyTakeaway: 'Start early from Bonbon Tower; 3–4 hrs ascent with local guide.',
  },
  {
    id: 'art-banza-ruins',
    title: 'Banza Church Ruins: The 17th-Century Bell Tower Held by a Giant Balete',
    topic: 'Heritage',
    source: 'Butuan Heritage Notes',
    url: 'https://en.wikipedia.org/wiki/Banza_Church_Ruins',
    readSummary:
      'History of the 1625 Recollect stone church burned in 1753 and now one of Mindanao’s most atmospheric surviving colonial ruins beside the Agusan River.',
    keyTakeaway: 'Combine with a morning stop at Banza palagsing makers.',
  },
  {
    id: 'art-festivals',
    title: 'Butuan City Festival Calendar: Kahimunan, Balangay, Abayan & Adlaw Hong Butuan',
    topic: 'Festivals',
    source: 'Caraga Cultural Digest',
    url: 'https://en.wikipedia.org/wiki/Butuan#Culture',
    readSummary:
      'Month-by-month breakdown of Butuan’s four flagship celebrations—January Kahimunan, May Balangay Fiesta, July Abayan fluvial parade, and August 2 Charter Day.',
    keyTakeaway: 'Peak cultural travel windows: mid-January & May 1–19.',
  },
  {
    id: 'art-palagsing',
    title: 'Palagsing & Laksoy: Discovering Butuan’s Native Sago & Nipa Culinary Traditions',
    topic: 'Food',
    source: 'Philippine Regional Gastronomy',
    url: 'https://en.wikipedia.org/wiki/Palagsing',
    readSummary:
      'Inside the preparation of palagsing from lumbia sago palm starch and young coconut, and why it anchors Butuan’s annual August Palagsing Festival.',
    keyTakeaway: 'Best bought fresh in the morning at Langihan Market or Banza.',
  },
  {
    id: 'art-lugar-lang',
    title: 'Getting Around Butuan by Multicab: Interactive Route Map (R1–R7 & R14)',
    topic: 'Travel Guide',
    source: 'BetterButuan — Lugar lang!',
    url: '/routes',
    isInternal: true,
    readSummary:
      'Use BetterButuan’s interactive commuter planner to see exact multicab routes from Bancasi Airport, Robinsons, and Langihan Terminal to City Hall, museums, and malls.',
    keyTakeaway: 'R1/R2 serve Bancasi Airport & Libertad; R3/R4/R5 serve east Butuan.',
  },
  {
    id: 'art-ctcad-office',
    title: 'City Tourism & Cultural Affairs Department (CTCAD) — Services & Contacts',
    topic: 'Travel Guide',
    source: '2026 Butuan Citizen’s Charter',
    url: '/offices/ctcad',
    isInternal: true,
    readSummary:
      'Official office location, contact email (ctcad@butuan.gov.ph), and Citizen’s Charter tourism assistance, tour guide coordination, and event permit services.',
    keyTakeaway: 'Direct City Hall contact for tourism inquiries & cultural permits.',
  },
];

export const visitorEssentials = [
  {
    label: 'By Air (BXU)',
    title: 'Bancasi Airport (Butuan Airport)',
    detail:
      'Daily direct flights from Manila (MNL) and Cebu (CEB) via Philippine Airlines and Cebu Pacific; ~15–20 mins to downtown via R1/R2 or airport transport.',
  },
  {
    label: 'By Land (Buses)',
    title: 'Langihan & Robinsons Integrated Terminals',
    detail:
      'Direct aircon buses from Cagayan de Oro (~4–5 hrs via Robinsons Terminal), Davao City (~6–7 hrs), Surigao City (~2.5–3 hrs), and Tandag (via Langihan Terminal).',
  },
  {
    label: 'By Sea',
    title: 'Port of Nasipit (Agusan del Norte)',
    detail:
      '25–30 minutes west of downtown Butuan; serves inter-island passenger ferries connecting Northern Mindanao to Cebu, Bohol, and Manila.',
  },
  {
    label: 'Getting Around',
    title: 'Multicabs (R1–R14), Motorelas & Tricycles',
    detail:
      'Check windshield codes R1–R7 & R14 on main corridors (use Lugar lang! for exact stops); use motorelas or tricycles for side streets and Banza/Bonbon.',
  },
  {
    label: 'Official Tourism Desk',
    title: 'City Tourism & Cultural Affairs Dept. (CTCAD)',
    detail:
      'City Hall Complex, Doongan · Email: ctcad@butuan.gov.ph · Open Mon–Fri, 8:00 AM – 5:00 PM (see Citizen’s Charter Office page for full services).',
  },
];
