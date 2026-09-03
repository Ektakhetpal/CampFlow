import { Link } from 'react-router-dom';

function About() {
  const values = [
    { icon: '🌿', title: 'Sustainability First', desc: 'We practice eco-friendly camping and preserve nature for future generations' },
    { icon: '🤝', title: 'Community Driven', desc: 'Building a community of nature lovers, campers, and outdoor enthusiasts' },
    { icon: '⭐', title: 'Excellence Always', desc: 'Committed to providing the best camping experience with top-notch facilities' },
  ];

  const team = [
    { 
      name: 'Sarah Green', 
      role: 'Founder & CEO', 
      image: '👩‍💼', 
      bio: 'Former park ranger with 15+ years of experience in outdoor hospitality. Passionate about connecting people with nature.',
      experience: '15+ years',
      location: 'Denver, CO'
    },
    { 
      name: 'John Forest', 
      role: 'Operations Director', 
      image: '👨‍💼', 
      bio: 'Ex-military logistics expert managing 4 campgrounds nationwide. Ensures smooth operations at every location.',
      experience: '12+ years',
      location: 'Colorado Springs, CO'
    },
    { 
      name: 'Emma Trail', 
      role: 'Customer Experience Head', 
      image: '👩‍💻', 
      bio: 'Hospitality specialist with a background in luxury resorts. Ensures every camper has a memorable stay.',
      experience: '10+ years',
      location: 'Denver, CO'
    },
    { 
      name: 'Mike Rivers', 
      role: 'Grounds & Maintenance Director', 
      image: '👨‍🔧', 
      bio: 'Expert in sustainable landscaping and campground maintenance. Keeps our sites beautiful year-round.',
      experience: '18+ years',
      location: 'Grand Junction, CO'
    },
    { 
      name: 'Lisa Parker', 
      role: 'Marketing & Events Manager', 
      image: '👩‍🎨', 
      bio: 'Creative professional specializing in outdoor events and community engagement. Plans special camping experiences.',
      experience: '8+ years',
      location: 'Denver, CO'
    },
    { 
      name: 'David Chen', 
      role: 'Technology & Innovation Lead', 
      image: '👨‍💻', 
      bio: 'Tech expert building the future of camping with digital solutions and seamless booking experiences.',
      experience: '9+ years',
      location: 'Boulder, CO'
    },
  ];

  const milestones = [
    { year: '2012', title: 'Founded', desc: 'Started with a single campground in Colorado' },
    { year: '2015', title: 'Expanded', desc: 'Opened second location in Michigan' },
    { year: '2018', title: 'Reached 10,000 Campers', desc: 'Welcomed our 10,000th happy camper' },
    { year: '2020', title: 'New Locations', desc: 'Added campgrounds in Arizona and California' },
    { year: '2023', title: '15,000+ Campers', desc: 'Served over 15,000 campers annually' },
  ];

  const awards = [
    { icon: '🏆', title: 'Best Campground', year: '2022', org: 'Outdoor Magazine' },
    { icon: '⭐', title: 'Top 10 Campsites', year: '2023', org: 'Camping Weekly' },
    { icon: '🌿', title: 'Eco-Friendly Award', year: '2023', org: 'Green Travel Association' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-medium mb-3">
            About Us
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">Green Valley Campgrounds</h1>
          <p className="text-gray-500 mt-2 max-w-2xl mx-auto">
            Connecting people with nature since 2012
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition">
            <div className="text-4xl mb-3">🎯</div>
            <h3 className="font-bold text-gray-900">Our Mission</h3>
            <p className="text-sm text-gray-500 mt-2">To provide unforgettable camping experiences that bring people closer to nature</p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition">
            <div className="text-4xl mb-3">👁️</div>
            <h3 className="font-bold text-gray-900">Our Vision</h3>
            <p className="text-sm text-gray-500 mt-2">To become America's most trusted and beloved campground network</p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition">
            <div className="text-4xl mb-3">💎</div>
            <h3 className="font-bold text-gray-900">Our Values</h3>
            <p className="text-sm text-gray-500 mt-2">Nature, Community, Excellence, and Sustainability</p>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="bg-primary text-white rounded-xl p-8 mb-12 max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold">12+</div>
              <div className="text-xs text-white/70 mt-1">Years of Excellence</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold">4</div>
              <div className="text-xs text-white/70 mt-1">Campground Locations</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold">15K+</div>
              <div className="text-xs text-white/70 mt-1">Happy Campers</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold">4.9</div>
              <div className="text-xs text-white/70 mt-1">Average Rating</div>
            </div>
          </div>
        </div>

        {/* Story */}
        <div className="bg-white rounded-xl shadow-sm p-8 mb-12 max-w-4xl mx-auto border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Story</h2>
          <p className="text-gray-600 leading-relaxed">
            Green Valley Campgrounds was founded in 2012 by Sarah Green, a former park ranger 
            who dreamed of creating a perfect camping experience for families and nature lovers. 
            What started as a single campground in the beautiful mountains of Colorado has grown 
            into 4 stunning locations across the United States.
          </p>
          <p className="text-gray-600 leading-relaxed mt-4">
            Today, we welcome thousands of campers each year, providing them with the perfect 
            blend of nature and comfort. Our commitment to quality, sustainability, and customer 
            satisfaction has made us a trusted name in outdoor hospitality. Every campground 
            is carefully maintained to preserve its natural beauty while offering modern amenities 
            for a comfortable stay.
          </p>
          <p className="text-gray-600 leading-relaxed mt-4">
            We believe that camping is more than just a vacation—it's a way to reconnect with 
            nature, create lasting memories, and build community. That's why every detail at 
            Green Valley Campgrounds is designed with you in mind.
          </p>
        </div>

        {/* Timeline */}
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-6">Our Journey</h2>
        <div className="relative max-w-3xl mx-auto mb-12">
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-primary/30 h-full"></div>
          {milestones.map((item, index) => (
            <div key={index} className={`relative flex items-center mb-8 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
              <div className="w-1/2"></div>
              <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-white shadow-md"></div>
              <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                  <span className="text-primary font-bold text-sm">{item.year}</span>
                  <h4 className="font-semibold text-gray-900">{item.title}</h4>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Awards */}
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-6">Awards & Recognition</h2>
        <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
          {awards.map((award, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="text-4xl mb-2">{award.icon}</div>
              <h4 className="font-bold text-gray-900">{award.title}</h4>
              <p className="text-sm text-gray-500">{award.year} • {award.org}</p>
            </div>
          ))}
        </div>

        {/* Team Section */}
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-6">Meet Our Team</h2>
        <p className="text-center text-gray-500 mb-8 max-w-2xl mx-auto">
          Our passionate team of outdoor enthusiasts is here to make your camping experience unforgettable
        </p>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {team.map((member, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition text-center">
              <div className="text-6xl mb-3">{member.image}</div>
              <h3 className="font-bold text-gray-900 text-lg">{member.name}</h3>
              <p className="text-sm text-primary font-medium">{member.role}</p>
              <div className="flex justify-center gap-4 text-xs text-gray-400 mt-2">
                <span>📍 {member.location}</span>
                <span>⏱️ {member.experience}</span>
              </div>
              <p className="text-sm text-gray-500 mt-3 leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-12 p-8 bg-primary/5 rounded-xl border border-primary/10 max-w-4xl mx-auto text-center">
          <h3 className="text-xl font-bold text-gray-900 mb-2">Ready to Camp With Us?</h3>
          <p className="text-gray-500 mb-4">Join thousands of happy campers and book your perfect getaway today</p>
          <Link to="/campgrounds" className="inline-block px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition">
            Explore Our Campgrounds
          </Link>
        </div>
      </div>
    </div>
  );
}

export default About;