import { Link, useNavigate } from 'react-router-dom';

function Homepage() {
  const navigate = useNavigate(); // ✅ YEH IMPORTANT HAI

  const stats = [
    { number: '12+', label: 'Years of Excellence' },
    { number: '4', label: 'Campground Locations' },
    { number: '15K+', label: 'Happy Campers' },
    { number: '4.9', label: 'Average Rating' },
  ];

  const features = [
    { icon: '📱', title: 'Easy Booking', desc: 'Book your campsite in just a few clicks' },
    { icon: '🔒', title: 'Secure Payments', desc: 'Your information is always safe with us' },
    { icon: '🔄', title: 'Free Cancellation', desc: 'Flexible booking options available' },
    { icon: '🏕️', title: '4 Unique Locations', desc: 'Choose from beautiful campgrounds across the US' },
    { icon: '⭐', title: 'Trusted Since 2012', desc: '12+ years of camping excellence' },
    { icon: '🌿', title: 'Eco-Friendly', desc: 'Sustainable practices for a greener future' },
  ];

  const testimonials = [
    { name: 'Sarah Johnson', location: 'Colorado', text: 'Amazing experience! The booking was seamless and the campsite was beautiful. Highly recommend!', rating: 5 },
    { name: 'Mike Peterson', location: 'Michigan', text: 'Best camping trip ever! The staff was friendly and the facilities were top-notch. Will come again!', rating: 5 },
    { name: 'Emily Davis', location: 'Arizona', text: 'Perfect getaway! Easy booking process and stunning views. A hidden gem!', rating: 5 },
  ];

  const popularDestinations = [
    { id: 1, name: 'Rocky Mountain Pines', location: 'Colorado', image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400&h=250&fit=crop', price: '$45/night' },
    { id: 2, name: 'Lakeview Retreat', location: 'Michigan', image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400&h=250&fit=crop', price: '$55/night' },
    { id: 3, name: 'Desert Oasis', location: 'Arizona', image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=400&h=250&fit=crop', price: '$40/night' },
    { id: 4, name: 'Coastal Redwoods', location: 'California', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400&h=250&fit=crop', price: '$65/night' },
  ];

  const galleryItems = [
    {
      id: 1,
      title: 'Mountain View Camping',
      desc: 'Wake up to stunning mountain views',
      image: 'https://images.pexels.com/photos/33054065/pexels-photo-33054065.png',
      location: 'Colorado'
    },
    {
      id: 2,
      title: 'Lakeside Camping',
      desc: 'Peaceful camping by crystal clear lakes',
      image: 'https://images.pexels.com/photos/6271632/pexels-photo-6271632.jpeg',
      location: 'Michigan'
    },
    {
      id: 3,
      title: 'Cozy Campfire Nights',
      desc: 'Gather around the warm campfire under stars',
      image: 'https://images.pexels.com/photos/33411954/pexels-photo-33411954.jpeg',
      location: 'Arizona'
    },
    {
      id: 4,
      title: 'Forest Adventure',
      desc: 'Explore the beauty of green forests',
      image: 'https://images.pexels.com/photos/19178410/pexels-photo-19178410.jpeg',
      location: 'California'
    },
    {
      id: 5,
      title: 'Tropical Rainforest',
      desc: 'Camp in the lush green tropical paradise',
      image: 'https://images.pexels.com/photos/2376989/pexels-photo-2376989.jpeg',
      location: 'Hawaii'
    },
    {
      id: 6,
      title: 'Sunrise Camping',
      desc: 'Start your day with a beautiful sunrise',
      image: 'https://images.pexels.com/photos/3232533/pexels-photo-3232533.jpeg',
      location: 'Colorado'
    }
  ];

  // ✅ FUNCTION: Hero Search - Campgrounds page pe le jaye
  const handleSearch = (e) => {
    e.preventDefault();
    const searchTerm = e.target.search.value.trim();
    if (searchTerm) {
      navigate(`/campgrounds?search=${searchTerm}`);
    } else {
      navigate('/campgrounds');
    }
  };

  // ✅ FUNCTION: Navigate to Campground Detail
  const goToCampground = (id) => {
    navigate(`/campground/${id}`);
  };

  return (
    <div>
      {/* ============================================ */}
      {/* 1. HERO SECTION */}
      {/* ============================================ */}
      <section className="relative h-[600px] md:h-[700px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1920&h=1080&fit=crop"
            alt="Camping in nature"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>
        </div>

        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 text-6xl animate-bounce opacity-30">🏕️</div>
          <div className="absolute bottom-20 right-10 text-6xl animate-pulse opacity-30">🌲</div>
          <div className="absolute top-1/2 left-1/4 text-6xl animate-pulse opacity-20">⛺</div>
          <div className="absolute bottom-1/3 right-1/4 text-6xl animate-bounce opacity-20">🔥</div>
        </div>

        <div className="relative z-10 container mx-auto px-4 h-full flex items-center justify-center text-center text-white">
          <div className="max-w-4xl">
            <span className="inline-block bg-accent/30 backdrop-blur-sm text-gray-900 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              🌟 Book Your Next Adventure
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-4 leading-tight">
              Find Your Perfect<br />Campground
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Discover the best camping spots across the United States. Book your dream getaway today.
            </p>
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
              <div className="flex flex-col md:flex-row gap-3 bg-white/10 backdrop-blur-sm p-2 rounded-2xl border border-white/20">
                <input
                  type="text"
                  name="search"
                  placeholder="Search by location or name..."
                  className="flex-1 px-4 py-3 rounded-xl text-black placeholder:text-gray-400 focus:outline-none bg-white/90"
                />
                <button type="submit" className="px-6 py-3 bg-accent text-gray-900 font-semibold rounded-xl hover:bg-pink-300 transition">
                  🔍 Search
                </button>
              </div>
            </form>
            <div className="flex flex-wrap justify-center gap-4 mt-6 text-white/70 text-sm">
              <span className="bg-white/10 px-3 py-1 rounded-full">📍 Colorado</span>
              <span className="bg-white/10 px-3 py-1 rounded-full">📍 Michigan</span>
              <span className="bg-white/10 px-3 py-1 rounded-full">📍 Arizona</span>
              <span className="bg-white/10 px-3 py-1 rounded-full">📍 California</span>
            </div>
            <div className="flex flex-wrap justify-center gap-6 mt-8 text-white/60 text-xs">
              <span>⭐ 4.9 Average Rating</span>
              <span>•</span>
              <span>🏆 Best Campground 2023</span>
              <span>•</span>
              <span>🌿 Eco-Friendly Certified</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 2. STATS SECTION */}
      {/* ============================================ */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">{stat.number}</div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 3. FEATURED CAMPGROUND */}
      {/* ============================================ */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <span className="inline-block bg-accent/30 text-primary px-4 py-1 rounded-full text-sm font-medium mb-3">
              🌟 Featured Campground
            </span>
            <h2 className="text-3xl font-bold text-gray-900">Campground of the Month</h2>
            <p className="text-gray-500 mt-2">Our top pick for this month</p>
          </div>

          <div className="max-w-4xl mx-auto bg-gray-50 rounded-2xl overflow-hidden shadow-sm border border-gray-100 md:flex">
            <div className="md:w-1/2 h-64 md:h-auto">
              <img
                src="https://images.unsplash.com/photo-1537905569824-f89f14cceb68?w=600&h=400&fit=crop"
                alt="Rocky Mountain Pines"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:w-1/2 p-8 flex flex-col justify-center">
              <span className="inline-block bg-accent/30 text-primary px-3 py-1 rounded-full text-xs font-medium mb-3 w-fit">⭐ Featured</span>
              <h3 className="text-2xl font-bold text-gray-900">Rocky Mountain Pines</h3>
              <p className="text-sm text-gray-500">📍 Colorado</p>
              <div className="flex gap-4 text-sm text-gray-600 mt-2">
                <span>🏕️ 50+ Sites</span>
                <span>⭐ 4.9 Rating</span>
              </div>
              <div className="mt-2">
                <span className="text-2xl font-bold text-primary">$45</span>
                <span className="text-gray-400">/night</span>
              </div>
              <h4 className="font-semibold text-gray-900 mt-4 mb-2">Why we love it:</h4>
              <ul className="space-y-1 text-gray-600 text-sm">
                <li>✓ Stunning mountain views</li>
                <li>✓ 50+ spacious campsites</li>
                <li>✓ Hiking trails nearby</li>
                <li>✓ Family-friendly atmosphere</li>
              </ul>
              <button 
                onClick={() => goToCampground(1)} 
                className="mt-4 px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition w-fit"
              >
                Book Now →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 4. REAL-TIME AVAILABILITY */}
      {/* ============================================ */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <span className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-medium mb-3">
              📊 Live Availability
            </span>
            <h2 className="text-3xl font-bold text-gray-900">Check Real-Time Availability</h2>
            <p className="text-gray-500 mt-2">See which campgrounds are available right now</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <div className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-green-500">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-semibold text-gray-900">Green Valley Pines</h4>
                  <p className="text-sm text-gray-500">Colorado</p>
                </div>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Available</span>
              </div>
              <p className="text-sm text-gray-400 mt-2">12 sites available</p>
            </div>
            <div className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-yellow-500">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-semibold text-gray-900">Lakeview Retreat</h4>
                  <p className="text-sm text-gray-500">Michigan</p>
                </div>
                <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full">Limited</span>
              </div>
              <p className="text-sm text-gray-400 mt-2">3 sites available</p>
            </div>
            <div className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-red-500">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-semibold text-gray-900">Desert Oasis Camp</h4>
                  <p className="text-sm text-gray-500">Arizona</p>
                </div>
                <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full">Booked</span>
              </div>
              <p className="text-sm text-gray-400 mt-2">Fully booked today</p>
            </div>
            <div className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-green-500">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-semibold text-gray-900">Coastal Pines Resort</h4>
                  <p className="text-sm text-gray-500">California</p>
                </div>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Available</span>
              </div>
              <p className="text-sm text-gray-400 mt-2">8 sites available</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 5. POPULAR DESTINATIONS */}
      {/* ============================================ */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <span className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-medium mb-3">
              🏕️ Popular Destinations
            </span>
            <h2 className="text-3xl font-bold text-gray-900">Most Booked Campgrounds</h2>
            <p className="text-gray-500 mt-2">Discover our most popular camping spots</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {popularDestinations.map((dest) => (
              <div 
                key={dest.id} 
                onClick={() => goToCampground(dest.id)}
                className="bg-white rounded-xl overflow-hidden hover:shadow-lg transition border border-gray-100 cursor-pointer"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover hover:scale-105 transition duration-500"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-900">{dest.name}</h3>
                  <p className="text-sm text-gray-500">{dest.location}</p>
                  <p className="text-sm font-semibold text-primary mt-2">{dest.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 6. FEATURES SECTION */}
      {/* ============================================ */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <span className="inline-block bg-accent/30 text-primary px-4 py-1 rounded-full text-sm font-medium mb-3">
              ✨ Why Choose Us
            </span>
            <h2 className="text-3xl font-bold text-gray-900">Made for Nature Lovers</h2>
            <p className="text-gray-500 mt-2 max-w-2xl mx-auto">
              Simple booking, beautiful locations, unforgettable experiences
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-xl hover:shadow-md transition border border-gray-100 text-center">
                <div className="text-4xl mb-3">{feature.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                <p className="text-sm text-gray-500">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 7. GALLERY SECTION */}
      {/* ============================================ */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <span className="inline-block bg-accent/30 text-primary px-4 py-1 rounded-full text-sm font-medium mb-3">
              📸 Experience Camping
            </span>
            <h2 className="text-3xl font-bold text-gray-900">See What Awaits You</h2>
            <p className="text-gray-500 mt-2">Explore our beautiful campgrounds through real images</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {galleryItems.map((item) => (
              <div
                key={item.id}
                onClick={() => goToCampground(item.id)}
                className="group relative bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-2xl transition-all duration-500 cursor-pointer"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                    <span className="text-4xl mb-3">🏕️</span>
                    <h3 className="text-white text-xl font-bold text-center">{item.title}</h3>
                    <p className="text-white/80 text-sm text-center mt-1">{item.desc}</p>
                    <span className="mt-3 px-4 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs rounded-full border border-white/30">
                      📍 {item.location}
                    </span>
                    <button className="mt-4 px-6 py-2.5 bg-white text-gray-900 rounded-full text-sm font-semibold hover:bg-gray-100 transition shadow-lg transform hover:scale-105">
                      Explore Now →
                    </button>
                  </div>
                </div>
                <div className="p-4 bg-white">
                  <h4 className="font-semibold text-gray-900">{item.title}</h4>
                  <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                  <span className="inline-block mt-2 text-xs bg-primary/10 text-primary px-2 py-0.5 rounded">
                    📍 {item.location}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 8. UPCOMING EVENTS */}
      {/* ============================================ */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <span className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-medium mb-3">
              📅 Upcoming Events
            </span>
            <h2 className="text-3xl font-bold text-gray-900">Don't Miss These Events</h2>
            <p className="text-gray-500 mt-2">Special camping experiences throughout the year</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
              <div className="h-40 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&h=300&fit=crop"
                  alt="Full Moon Camping"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <div className="text-sm font-medium text-primary">📍 Colorado</div>
                <h3 className="text-lg font-bold text-gray-900">🏕️ Full Moon Camping</h3>
                <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                  <span>📅 Aug 19, 2026</span>
                  <span>•</span>
                  <span>⏰ 8:00 PM</span>
                </div>
                <p className="text-sm text-gray-600 mt-2">Experience the magic of camping under the full moon with guided night hikes.</p>
                <button 
                  onClick={() => navigate('/contact')}
                  className="mt-3 px-4 py-1.5 bg-primary text-white text-sm rounded-lg hover:bg-primary/90 transition"
                >
                  Register Now
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
              <div className="h-40 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=600&h=300&fit=crop"
                  alt="Desert Stargazing"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <div className="text-sm font-medium text-primary">📍 Arizona</div>
                <h3 className="text-lg font-bold text-gray-900">🌵 Desert Stargazing</h3>
                <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                  <span>📅 Sep 5, 2026</span>
                  <span>•</span>
                  <span>⏰ 7:00 PM</span>
                </div>
                <p className="text-sm text-gray-600 mt-2">Join us for an unforgettable stargazing experience in the desert sky.</p>
                <button 
                  onClick={() => navigate('/contact')}
                  className="mt-3 px-4 py-1.5 bg-primary text-white text-sm rounded-lg hover:bg-primary/90 transition"
                >
                  Register Now
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
              <div className="h-40 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&h=300&fit=crop"
                  alt="Coastal Camping Fest"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <div className="text-sm font-medium text-primary">📍 California</div>
                <h3 className="text-lg font-bold text-gray-900">🌲 Coastal Camping Fest</h3>
                <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                  <span>📅 Oct 10-12, 2026</span>
                  <span>•</span>
                  <span>⏰ All Day</span>
                </div>
                <p className="text-sm text-gray-600 mt-2">A 3-day camping festival with workshops, music, and outdoor activities.</p>
                <button 
                  onClick={() => navigate('/contact')}
                  className="mt-3 px-4 py-1.5 bg-primary text-white text-sm rounded-lg hover:bg-primary/90 transition"
                >
                  Register Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 9. TESTIMONIALS */}
      {/* ============================================ */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <span className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-medium mb-3">
              💬 Testimonials
            </span>
            <h2 className="text-3xl font-bold text-gray-900">What Our Campers Say</h2>
            <p className="text-gray-500 mt-2">Real experiences from real campers</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl border border-gray-100 hover:shadow-md transition">
                <div className="flex text-yellow-400 mb-3">
                  {'⭐'.repeat(testimonial.rating)}
                </div>
                <p className="text-gray-700 text-sm italic">"{testimonial.text}"</p>
                <div className="mt-4">
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-400">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 10. CTA SECTION */}
      {/* ============================================ */}
      <section className="py-16 bg-primary" style={{ backgroundColor: '#6b3f6b' }}>
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Your Adventure?</h2>
          <p className="text-white/80 mb-6 max-w-2xl mx-auto">
            Join thousands of happy campers and book your perfect camping experience today.
          </p>
          <Link to="/campgrounds" className="inline-block px-8 py-3 bg-accent text-gray-900 rounded-lg hover:bg-pink-300 transition font-semibold" style={{ backgroundColor: '#f5c6d0' }}>
            🏕️ Explore Campgrounds
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Homepage;