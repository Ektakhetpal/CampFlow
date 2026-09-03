export const campgroundsData = [
  {
    id: 1,
    name: 'Green Valley Pines',
    location: 'Colorado',
    lat: 39.5501,
    lng: -105.7821,
    image: 'https://images.unsplash.com/photo-1537905569824-f89f14cceb68?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1537905569824-f89f14cceb68?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&h=600&fit=crop',
    ],
    basePrice: 45,
    price: 45,
    description: 'Nestled in the pine forests with breathtaking mountain views',
    longDescription: 'Green Valley Pines offers a perfect escape into nature with well-maintained campsites, hiking trails, and stunning scenery. Wake up to the sound of birds and the fresh mountain air. Our campground features spacious sites, modern amenities, and easy access to outdoor adventures in the beautiful Colorado Rockies.',
    rating: 4.8,
    reviews: 124,
    availableSites: 12,
    amenities: ['RV Hookups', 'Tent Sites', 'Hiking Trails', 'Fire Pits', 'Restrooms', 'Showers', 'Parking', 'Pet Friendly', 'Picnic Areas', 'WiFi'],
    activities: ['Hiking', 'Fishing', 'Bird Watching', 'Photography', 'Star Gazing', 'Mountain Biking', 'Nature Walks'],
    policies: ['Free cancellation up to 48 hours before check-in', 'Pets allowed with additional fee', 'Quiet hours 10 PM - 7 AM', 'Maximum 6 people per site', 'Check-in: 3:00 PM', 'Check-out: 11:00 AM'],
    checkIn: '3:00 PM',
    checkOut: '11:00 AM',
    isFeatured: true,
    isActive: true,
    area: 'Mountain',
    seasonalPricing: {
      peak: { label: 'Summer', multiplier: 1.4, months: 'Jun-Aug' },
      off: { label: 'Winter', multiplier: 0.8, months: 'Dec-Feb' },
      standard: { label: 'Spring/Fall', multiplier: 1.0, months: 'Mar-May, Sep-Nov' },
    },
    sites: [
      // ✅ REMOVED 'price' field - uses campground basePrice
      { id: 1, name: 'Pine 1', type: 'Tent', size: '20x20', status: 'available', lat: 39.5481, lng: -105.7801, rating: 4.8, reviews: 124, amenities: ['Fire Pit', 'Picnic Table'] },
      { id: 2, name: 'Pine 2', type: 'Tent', size: '20x20', status: 'booked', lat: 39.5501, lng: -105.7821, rating: 4.6, reviews: 98, amenities: ['Fire Pit', 'Picnic Table'] },
      { id: 3, name: 'Pine 3', type: 'RV', size: '30x40', status: 'available', lat: 39.5521, lng: -105.7841, rating: 4.9, reviews: 156, amenities: ['Full Hookup', 'WiFi'] },
      { id: 4, name: 'Pine 4', type: 'Cabin', size: '15x20', status: 'available', lat: 39.5541, lng: -105.7861, rating: 4.7, reviews: 89, amenities: ['Kitchen', 'Bathroom'] },
      { id: 5, name: 'Pine 5', type: 'Tent', size: '20x20', status: 'limited', lat: 39.5561, lng: -105.7881, rating: 4.5, reviews: 76, amenities: ['Fire Pit'] },
      { id: 6, name: 'Pine 6', type: 'RV', size: '30x40', status: 'booked', lat: 39.5581, lng: -105.7901, rating: 4.8, reviews: 112, amenities: ['Full Hookup', 'WiFi'] },
    ]
  },
  {
    id: 2,
    name: 'Lakeview Retreat',
    location: 'Michigan',
    lat: 44.3148,
    lng: -85.6024,
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1537905569824-f89f14cceb68?w=800&h=600&fit=crop',
    ],
    basePrice: 55,
    price: 55,
    description: 'Peaceful lakeside camping with crystal clear waters',
    longDescription: 'Lakeview Retreat offers a serene lakeside camping experience with stunning water views. Enjoy swimming, kayaking, and fishing right at your doorstep. Our well-maintained sites provide the perfect balance of comfort and nature, making it an ideal getaway for families and couples.',
    rating: 4.9,
    reviews: 98,
    availableSites: 8,
    amenities: ['Kayaking', 'Fishing', 'Beach Access', 'Swimming', 'Boat Rental', 'Picnic Areas', 'Playground', 'Fire Pits', 'Restrooms', 'Showers'],
    activities: ['Kayaking', 'Fishing', 'Swimming', 'Bird Watching', 'Photography', 'Boat Tours', 'Water Sports'],
    policies: ['Free cancellation up to 48 hours before check-in', 'No pets allowed', 'Quiet hours 9 PM - 8 AM', 'Maximum 8 people per site', 'Check-in: 3:00 PM', 'Check-out: 11:00 AM'],
    checkIn: '3:00 PM',
    checkOut: '11:00 AM',
    isFeatured: true,
    isActive: true,
    area: 'Lake',
    seasonalPricing: {
      peak: { label: 'Summer', multiplier: 1.4, months: 'Jun-Aug' },
      off: { label: 'Winter', multiplier: 0.8, months: 'Dec-Feb' },
      standard: { label: 'Spring/Fall', multiplier: 1.0, months: 'Mar-May, Sep-Nov' },
    },
    sites: [
      // ✅ REMOVED 'price' field - uses campground basePrice
      { id: 7, name: 'Lake 1', type: 'Tent', size: '20x20', status: 'available', lat: 44.3128, lng: -85.6004, rating: 4.9, reviews: 134, amenities: ['Fire Pit', 'Lake View'] },
      { id: 8, name: 'Lake 2', type: 'Tent', size: '20x20', status: 'available', lat: 44.3148, lng: -85.6024, rating: 4.7, reviews: 102, amenities: ['Fire Pit', 'Lake View'] },
      { id: 9, name: 'Lake 3', type: 'RV', size: '30x40', status: 'booked', lat: 44.3168, lng: -85.6044, rating: 4.8, reviews: 88, amenities: ['Full Hookup', 'WiFi'] },
      { id: 10, name: 'Lake 4', type: 'Cabin', size: '15x20', status: 'available', lat: 44.3188, lng: -85.6064, rating: 4.9, reviews: 145, amenities: ['Kitchen', 'Bathroom'] },
      { id: 11, name: 'Lake 5', type: 'Tent', size: '20x20', status: 'limited', lat: 44.3208, lng: -85.6084, rating: 4.6, reviews: 67, amenities: ['Fire Pit', 'Lake View'] },
    ]
  },
  {
    id: 3,
    name: 'Desert Oasis Camp',
    location: 'Arizona',
    lat: 33.4484,
    lng: -112.0740,
    image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1537905569824-f89f14cceb68?w=800&h=600&fit=crop',
    ],
    basePrice: 40,
    price: 40,
    description: 'Unique desert camping experience under starlit skies',
    longDescription: 'Desert Oasis Camp offers a one-of-a-kind camping experience in the beautiful Arizona desert. Marvel at the stunning sunsets, gaze at the incredible star-filled night skies, and explore the unique desert landscape. Our campsites provide a perfect base for desert adventures and photography.',
    rating: 4.6,
    reviews: 76,
    availableSites: 6,
    amenities: ['Stargazing', 'Hiking', 'Sunsets', 'Photography', 'Fire Pits', 'Picnic Areas', 'Restrooms', 'Showers', 'Parking'],
    activities: ['Stargazing', 'Photography', 'Hiking', 'Desert Exploration', 'Sunset Viewing', 'Wildlife Watching'],
    policies: ['Free cancellation up to 48 hours before check-in', 'Pets allowed', 'No campfires during summer months', 'Maximum 6 people per site', 'Check-in: 3:00 PM', 'Check-out: 11:00 AM'],
    checkIn: '3:00 PM',
    checkOut: '11:00 AM',
    isFeatured: false,
    isActive: true,
    area: 'Desert',
    seasonalPricing: {
      peak: { label: 'Spring', multiplier: 1.3, months: 'Mar-May' },
      off: { label: 'Summer', multiplier: 0.7, months: 'Jun-Aug' },
      standard: { label: 'Fall/Winter', multiplier: 1.0, months: 'Sep-Feb' },
    },
    sites: [
      // ✅ REMOVED 'price' field - uses campground basePrice
      { id: 12, name: 'Oasis 1', type: 'Tent', size: '20x20', status: 'available', lat: 33.4464, lng: -112.0720, rating: 4.7, reviews: 92, amenities: ['Fire Pit', 'Desert View'] },
      { id: 13, name: 'Oasis 2', type: 'Tent', size: '20x20', status: 'booked', lat: 33.4484, lng: -112.0740, rating: 4.5, reviews: 78, amenities: ['Fire Pit'] },
      { id: 14, name: 'Oasis 3', type: 'RV', size: '30x40', status: 'available', lat: 33.4504, lng: -112.0760, rating: 4.8, reviews: 110, amenities: ['Full Hookup', 'WiFi'] },
      { id: 15, name: 'Oasis 4', type: 'Cabin', size: '15x20', status: 'available', lat: 33.4524, lng: -112.0780, rating: 4.9, reviews: 130, amenities: ['Kitchen', 'Bathroom'] },
    ]
  },
  {
    id: 4,
    name: 'Coastal Pines Resort',
    location: 'California',
    lat: 36.7783,
    lng: -119.4179,
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400&h=300&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1537905569824-f89f14cceb68?w=800&h=600&fit=crop',
    ],
    basePrice: 65,
    price: 65,
    description: 'Camping with stunning ocean views and majestic redwood forests',
    longDescription: 'Coastal Pines Resort combines the best of both worlds - breathtaking ocean views and majestic redwood forests. Experience the unique coastal climate while being surrounded by ancient trees. Our resort-style campground offers premium amenities and unforgettable views of the California coast.',
    rating: 4.7,
    reviews: 112,
    availableSites: 10,
    amenities: ['Beach Access', 'Redwoods', 'Surfing', 'Wildlife', 'Hiking Trails', 'Ocean Views', 'Picnic Areas', 'Playground', 'Restrooms', 'Showers', 'Parking', 'WiFi'],
    activities: ['Surfing', 'Hiking', 'Wildlife Watching', 'Photography', 'Beach Activities', 'Redwood Tours', 'Kayaking', 'Fishing'],
    policies: ['Free cancellation up to 48 hours before check-in', 'Pets allowed in designated areas', 'Beach access closes at sunset', 'Maximum 8 people per site', 'Check-in: 3:00 PM', 'Check-out: 11:00 AM'],
    checkIn: '3:00 PM',
    checkOut: '11:00 AM',
    isFeatured: true,
    isActive: true,
    area: 'Coastal',
    seasonalPricing: {
      peak: { label: 'Summer', multiplier: 1.4, months: 'Jun-Aug' },
      off: { label: 'Winter', multiplier: 0.8, months: 'Dec-Feb' },
      standard: { label: 'Spring/Fall', multiplier: 1.0, months: 'Mar-May, Sep-Nov' },
    },
    sites: [
      // ✅ REMOVED 'price' field - uses campground basePrice
      { id: 16, name: 'Coastal 1', type: 'Tent', size: '20x20', status: 'available', lat: 36.7763, lng: -119.4159, rating: 4.8, reviews: 120, amenities: ['Fire Pit', 'Ocean View'] },
      { id: 17, name: 'Coastal 2', type: 'Tent', size: '20x20', status: 'available', lat: 36.7783, lng: -119.4179, rating: 4.9, reviews: 140, amenities: ['Fire Pit', 'Ocean View'] },
      { id: 18, name: 'Coastal 3', type: 'RV', size: '30x40', status: 'booked', lat: 36.7803, lng: -119.4199, rating: 4.7, reviews: 95, amenities: ['Full Hookup', 'WiFi'] },
      { id: 19, name: 'Coastal 4', type: 'Cabin', size: '15x20', status: 'available', lat: 36.7823, lng: -119.4219, rating: 4.9, reviews: 150, amenities: ['Kitchen', 'Bathroom'] },
      { id: 20, name: 'Coastal 5', type: 'Tent', size: '20x20', status: 'limited', lat: 36.7843, lng: -119.4239, rating: 4.6, reviews: 85, amenities: ['Fire Pit', 'Ocean View'] },
      { id: 21, name: 'Coastal 6', type: 'RV', size: '30x40', status: 'available', lat: 36.7863, lng: -119.4259, rating: 4.8, reviews: 115, amenities: ['Full Hookup', 'WiFi', 'Patio'] },
    ]
  }
];

// ✅ Helper: Get seasonal price for a campground
export const getSeasonalPrice = (campground, checkInDate) => {
  if (!campground || !campground.seasonalPricing) {
    return { 
      season: 'standard', 
      label: 'Standard', 
      multiplier: 1.0, 
      finalPrice: campground?.basePrice || 50, 
      basePrice: campground?.basePrice || 50 
    };
  }

  const date = new Date(checkInDate);
  const month = date.getMonth();
  
  let season = 'standard';
  const peakMonths = [5, 6, 7]; // June, July, August
  const offMonths = [11, 0, 1]; // December, January, February
  
  if (peakMonths.includes(month)) {
    season = 'peak';
  } else if (offMonths.includes(month)) {
    season = 'off';
  }
  
  const pricing = campground.seasonalPricing[season];
  const basePrice = campground.basePrice || 50;
  const finalPrice = Math.round(basePrice * pricing.multiplier);
  
  return {
    season,
    label: pricing.label,
    multiplier: pricing.multiplier,
    finalPrice,
    basePrice,
  };
};

// ✅ Helper: Get site price with seasonal multiplier
export const getSitePrice = (campground, site, checkInDate) => {
  if (!checkInDate) {
    return campground?.basePrice || 50;
  }
  const seasonal = getSeasonalPrice(campground, checkInDate);
  return seasonal.finalPrice;
};

export const getAllSites = () => {
  const allSites = [];
  campgroundsData.forEach(camp => {
    camp.sites.forEach(site => {
      allSites.push({
        ...site,
        campgroundId: camp.id,
        campgroundName: camp.name,
        campgroundLocation: camp.location,
        campgroundImage: camp.image,
        basePrice: camp.basePrice,
        seasonalPricing: camp.seasonalPricing,
      });
    });
  });
  return allSites;
};

export const getCampgroundById = (id) => {
  return campgroundsData.find(c => c.id === parseInt(id));
};

export const getSiteById = (id) => {
  const allSites = getAllSites();
  return allSites.find(s => s.id === parseInt(id));
};