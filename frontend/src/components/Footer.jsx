import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Services',
      links: [
        'Web Designing',
        'Web Development',
        'App Development',
        'Data Solutions',
      ],
    },
    {
      title: 'Company',
      links: ['About Us', 'Carrier', 'Projects', 'Blog'],
    },
    {
      title: 'Support',
      links: ['Contact Us', 'FAQ', 'Privacy Policy', 'Terms of Service'],
    },
  ];

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-brandBlue1 to-brandBlue5 rounded-lg flex items-center justify-center shadow-md">
                <span className="text-gray-900 font-bold text-xl">Z</span>
              </div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-brandBlue1 to-brandBlue5 bg-clip-text text-transparent">
                Zsylo
              </h3>
            </motion.div>
            <p className="text-gray-400 mb-4">
              Transforming businesses through innovative technology solutions since 2014.
            </p>
            <div className="flex gap-4">
              {['💼', '🐦', '👥', '📷'].map((icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.2, y: -2 }}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-brandBlue5 transition-colors"
                >
                  {icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Footer Sections */}
          {footerSections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <h4 className="text-lg font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <motion.a
                      href={`#${link.toLowerCase().replace(' ', '-')}`}
                      whileHover={{ x: 5 }}
                      className="text-gray-400 hover:text-brandBlue3 transition-colors inline-block"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border-t border-gray-800 pt-8 mb-8"
        >
          <div className="max-w-md mx-auto text-center">
            <h4 className="text-lg font-semibold mb-2">Subscribe to Our Newsletter</h4>
            <p className="text-gray-400 mb-4 text-sm">
              Get the latest updates and insights delivered to your inbox
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-brandBlue5 focus:border-transparent outline-none text-white"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2 bg-gradient-to-r from-brandBlue2 to-brandBlue5 rounded-lg font-semibold"
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
          <p>© {currentYear} Zsylo. All rights reserved.</p>
          <p className="mt-2">Zsylo Company Pvt</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
