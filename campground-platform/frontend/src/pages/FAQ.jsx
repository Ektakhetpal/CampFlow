import { useState } from 'react';

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      category: 'Booking',
      q: 'How do I book a campsite?',
      a: 'Simply browse our campgrounds, select your preferred site, choose your dates, and complete the booking process. It takes just a few minutes!',
    },
    {
      category: 'Booking',
      q: 'Can I modify my booking?',
      a: 'Yes, you can modify your booking up to 48 hours before check-in. Please contact our support team for assistance.',
    },
    {
      category: 'Cancellation',
      q: 'What is your cancellation policy?',
      a: 'Free cancellation up to 48 hours before check-in. After that, a 50% refund is available up to 24 hours before check-in. No refund for cancellations within 24 hours.',
    },
    {
      category: 'Pets',
      q: 'Are pets allowed at the campgrounds?',
      a: 'Yes! We love pets. Most of our campgrounds are pet-friendly. Please check individual campground policies for specific rules and any additional fees.',
    },
    {
      category: 'Amenities',
      q: 'What amenities are included?',
      a: 'Amenities vary by campground but typically include: RV hookups, tent sites, hiking trails, fire pits, restroom facilities, and picnic areas. Some locations also offer swimming pools and playgrounds.',
    },
    {
      category: 'Pricing',
      q: 'How do I check availability and pricing?',
      a: 'Use our search feature to check real-time availability for any campground and date range. Prices vary by season and campground location.',
    },
    {
      category: 'WiFi',
      q: 'Is there WiFi available?',
      a: 'Yes, we offer WiFi at all our campgrounds. Some remote areas may have limited connectivity. Please check individual campground details for specific information.',
    },
    {
      category: 'Check-in',
      q: 'What time is check-in and check-out?',
      a: 'Check-in is at 3:00 PM and check-out is at 11:00 AM. Early check-in and late check-out may be available upon request.',
    },
  ];

  // Get unique categories
  const categories = [...new Set(faqs.map(f => f.category))];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-medium mb-3">
            FAQ
          </span>
          <h1 className="text-4xl font-bold text-gray-900">Frequently Asked Questions</h1>
          <p className="text-gray-500 mt-2">Find answers to common questions about camping with us</p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search for answers..."
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition bg-white"
          />
        </div>

        {/* FAQ Categories */}
        {categories.map((category) => (
          <div key={category} className="mb-8">
            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
              {category}
            </h2>
            <div className="space-y-3">
              {faqs
                .filter(f => f.category === category)
                .map((faq, index) => {
                  const globalIndex = faqs.indexOf(faq);
                  return (
                    <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                      <button
                        className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition"
                        onClick={() => setOpenIndex(openIndex === globalIndex ? null : globalIndex)}
                      >
                        <span className="font-medium text-gray-900 text-sm">{faq.q}</span>
                        <span className="text-2xl text-gray-400 font-light">
                          {openIndex === globalIndex ? '−' : '+'}
                        </span>
                      </button>
                      {openIndex === globalIndex && (
                        <div className="px-6 pb-4 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-4">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
            </div>
          </div>
        ))}

        {/* Contact CTA */}
        <div className="mt-12 p-6 bg-primary/5 rounded-xl border border-primary/10 text-center">
          <p className="text-gray-600 text-sm">
            Still have questions?{' '}
            <a href="/contact" className="text-primary font-medium hover:underline">
              Contact our support team
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default FAQ;