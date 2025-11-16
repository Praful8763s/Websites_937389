import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AboutUs = () => {
  const sectionRef = useRef(null);
  const statsRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  const stats = [
    { number: '500+', label: 'Projects Completed' },
    { number: '200+', label: 'Happy Clients' },
    { number: '50+', label: 'Expert Team Members' },
    { number: '10+', label: 'Years Experience' },
  ];

  const values = [
    {
      title: 'Innovation',
      description: 'We embrace cutting-edge technologies to deliver forward-thinking solutions.',
      icon: '💡',
    },
    {
      title: 'Quality',
      description: 'Excellence is our standard in every project we undertake.',
      icon: '⭐',
    },
    {
      title: 'Reliability',
      description: 'We deliver on our promises with consistent, dependable results.',
      icon: '🤝',
    },
    {
      title: 'Customer Focus',
      description: 'Your success is our priority, and we work tirelessly to achieve it.',
      icon: '❤️',
    },
  ];

  useEffect(() => {
    const counters = gsap.utils.toArray('.stat-number');
    
    counters.forEach((counter) => {
      const target = counter.getAttribute('data-target');
      const obj = { value: 0 };
      
      gsap.to(obj, {
        value: parseInt(target),
        duration: 2,
        ease: 'power1.out',
        scrollTrigger: {
          trigger: counter,
          start: 'top bottom-=100',
          toggleActions: 'play none none none',
        },
        onUpdate: () => {
          counter.textContent = Math.ceil(obj.value) + '+';
        },
      });
    });
  }, []);

  return (
    <section id="about-us" ref={sectionRef} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Us
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transforming businesses through innovative technology solutions since 2014
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Who We Are
            </h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              We are a team of passionate technologists, designers, and strategists 
              dedicated to helping businesses thrive in the digital age. Our expertise 
              spans across web development, mobile applications, data analytics, and 
              comprehensive digital solutions.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              With over a decade of experience, we've helped hundreds of companies 
              transform their digital presence and achieve remarkable growth. Our 
              commitment to excellence and innovation drives everything we do.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-brandBlue2 to-brandBlue5 rounded-2xl p-8 h-full flex items-center justify-center">
              <div className="text-center text-white">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="text-6xl mb-4"
                >
                  🚀
                </motion.div>
                <h4 className="text-2xl font-bold mb-2">Our Mission</h4>
                <p className="text-white/90">
                  Empowering businesses with technology that drives growth and innovation
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          ref={statsRef}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div
                className="stat-number text-4xl md:text-5xl font-bold text-brandBlue5 mb-2"
                data-target={stat.number.replace('+', '')}
              >
                0+
              </div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Our Core Values
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-gray-50 rounded-xl p-6 text-center"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">
                  {value.title}
                </h4>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;
