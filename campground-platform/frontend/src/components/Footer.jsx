import { Link } from 'react-router-dom';

function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { path: '/about', label: 'About Us' },
    { path: '/campgrounds', label: 'Campgrounds' },
    { path: '/faq', label: 'FAQ' },
    { path: '/contact', label: 'Contact' },
  ];

  const policies = [
    { path: '/privacy', label: 'Privacy Policy' },
    { path: '/terms', label: 'Terms of Service' },
    { path: '/cancellation', label: 'Cancellation Policy' },
  ];

  const contactInfo = [
    { icon: '📍', text: 'Green Valley Campgrounds, Denver, CO' },
    { icon: '📞', text: '+1 (555) 123-4567' },
    { icon: '📧', text: 'info@campflow.com' },
  ];

  return (
    <footer style={{ backgroundColor: '#6b3f6b' }}>
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <span className="text-xl font-bold text-white">CampFlow</span>
            </Link>
            <p className="text-sm text-white/80 leading-relaxed">
              Your trusted platform for booking the best camping experiences across the United States.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.path} 
                    className="text-sm text-white/70 hover:text-white transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="font-semibold text-white mb-4">Policies</h4>
            <ul className="space-y-2">
              {policies.map((policy, index) => (
                <li key={index}>
                  <Link 
                    to={policy.path} 
                    className="text-sm text-white/70 hover:text-white transition"
                  >
                    {policy.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3">
              {contactInfo.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-sm text-white/80">
                  <span className="text-white">{item.icon}</span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t py-4" style={{ borderColor: '#7a4f7a' }}>
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-sm text-white/60">
          <p>&copy; {currentYear} CampFlow. All rights reserved.</p>
          <p className="mt-2 md:mt-0 text-white/60">Made with ❤️ by Green Valley Campgrounds</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;