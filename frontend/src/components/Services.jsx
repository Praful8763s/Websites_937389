import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const services = [
    {
      title: 'Web Designing',
      description: 'Beautiful, user-centric designs that captivate and engage your audience.',
      icon: '🎨',
      gradient: 'from-[#97DFFC] to-[#8EB5F0]',
    },
    {
      title: 'Web Development',
      description: 'Robust, scalable web applications built with cutting-edge technologies.',
      icon: '💻',
      gradient: 'from-[#8EB5F0] to-[#8AA0EA]',
    },
    {
      title: 'Web Deployment',
      description: 'Seamless deployment solutions ensuring your application is always online.',
      icon: '🚀',
      gradient: 'from-[#8AA0EA] to-[#8895E7]',
    },
    {
      title: 'Company Details',
      description: 'Professional company profiles and information management systems.',
      icon: '🏢',
      gradient: 'from-[#8895E7] to-[#858AE3]',
    },
    {
      title: 'Web Hosting',
      description: 'Reliable, fast, and secure hosting solutions for your online presence.',
      icon: '🌐',
      gradient: 'from-[#858AE3] to-[#8AA0EA]',
    },
    {
      title: 'App Development',
      description: 'Native and cross-platform mobile applications that users love.',
      icon: '📱',
      gradient: 'from-[#8AA0EA] to-[#97DFFC]',
    },
    {
      title: 'Logo Designing',
      description: 'Unique brand identities that make your business stand out.',
      icon: '✨',
      gradient: 'from-[#97DFFC] to-[#8895E7]',
    },
    {
      title: 'Data Related Solutions',
      description: 'Advanced analytics and data management to drive informed decisions.',
      icon: '📊',
      gradient: 'from-[#8EB5F0] to-[#858AE3]',
    },
  ];

  const technologies = [
    {
      category: 'Frontend',
      items: [
        { name: 'React.js', icon: '⚛️', color: '#61DAFB' },
        { name: 'Vue.js', icon: '💚', color: '#42B883' },
        { name: 'Angular', icon: '🅰️', color: '#DD0031' },
        { name: 'Next.js', icon: '▲', color: '#000000' },
      ],
    },
    {
      category: 'Backend',
      items: [
        { name: 'Node.js', icon: '🟢', color: '#339933' },
        { name: 'Express.js', icon: '🚂', color: '#000000' },
        { name: 'Python', icon: '🐍', color: '#3776AB' },
        { name: 'Django', icon: '🎸', color: '#092E20' },
      ],
    },
    {
      category: 'Databases',
      items: [
        { name: 'MongoDB', icon: '🍃', color: '#47A248' },
        { name: 'PostgreSQL', icon: '🐘', color: '#4169E1' },
        { name: 'MySQL', icon: '🐬', color: '#4479A1' },
        { name: 'Redis', icon: '📮', color: '#DC382D' },
      ],
    },
    {
      category: 'Cloud Solutions',
      items: [
        { name: 'AWS', icon: '☁️', color: '#FF9900' },
        { name: 'Azure', icon: '🌐', color: '#0089D6' },
        { name: 'Google Cloud', icon: '☁️', color: '#4285F4' },
        { name: 'Digital Ocean', icon: '🌊', color: '#0080FF' },
      ],
    },
  ];

  useEffect(() => {
    const cards = gsap.utils.toArray('.service-card');
    
    cards.forEach((card) => {
      gsap.fromTo(
        card,
        { 
          y: 100, 
          opacity: 0,
          scale: 0.8,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top bottom-=100',
            end: 'bottom center',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section id="services" ref={sectionRef} className="py-20 bg-gradient-to-br from-[#97DFFC] via-[#8AA0EA] to-[#858AE3] w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our Services
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Comprehensive solutions tailored to elevate your business to new heights
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="service-card group"
            >
              <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 h-full shadow-soft hover:shadow-hover transition-all duration-300">
                <div
                  className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center text-3xl mb-4`}
                >
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-brandBlue5 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
                <motion.div
                  initial={{ width: 0 }}
                  whileHover={{ width: '100%' }}
                  className="h-1 bg-gradient-to-r from-brandBlue2 to-brandBlue5 mt-4 rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Technologies Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">
            Technologies We Master
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto text-center mb-12">
            Cutting-edge tools and frameworks to build your vision
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {technologies.map((tech, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-soft hover:shadow-hover transition-all duration-300"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center bg-gradient-to-r from-brandBlue2 to-brandBlue5 bg-clip-text text-transparent">
                  {tech.category}
                </h3>
                <div className="space-y-4">
                  {tech.items.map((item, itemIdx) => (
                    <motion.div
                      key={itemIdx}
                      whileHover={{ scale: 1.05, x: 10 }}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-all duration-200 cursor-pointer"
                    >
                      <span className="text-2xl">{item.icon}</span>
                      <span className="font-medium text-gray-700">{item.name}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
