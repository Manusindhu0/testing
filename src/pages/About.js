import React from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiAward, FiTrendingUp, FiGlobe } from 'react-icons/fi';

// Components
import SectionTitle from '../components/SectionTitle';

const About = () => {
  // Team members data
  const teamMembers = [
    {
      name: 'Alex Johnson',
      role: 'Founder & CEO',
      image: '/images/team/alex.jpg',
      bio: 'Alex founded StrideX with a vision to create sneakers that combine style, comfort, and innovation.'
    },
    {
      name: 'Sarah Chen',
      role: 'Head of Design',
      image: '/images/team/sarah.jpg',
      bio: 'With over 15 years in footwear design, Sarah leads our creative team in developing cutting-edge styles.'
    },
    {
      name: 'Marcus Williams',
      role: 'Product Development',
      image: '/images/team/marcus.jpg',
      bio: 'Marcus ensures that every StrideX sneaker meets our high standards for quality and performance.'
    },
    {
      name: 'Olivia Rodriguez',
      role: 'Marketing Director',
      image: '/images/team/olivia.jpg',
      bio: 'Olivia brings our brand story to life through innovative marketing campaigns and partnerships.'
    }
  ];

  // Company stats
  const stats = [
    { icon: <FiUsers />, value: '500K+', label: 'Happy Customers' },
    { icon: <FiAward />, value: '15+', label: 'Design Awards' },
    { icon: <FiTrendingUp />, value: '30+', label: 'Shoe Models' },
    { icon: <FiGlobe />, value: '25+', label: 'Countries' }
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <div className="about-page pt-24 pb-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-20 mb-16">
        <div className="container-custom">
          <motion.div 
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Story</h1>
            <p className="text-xl text-gray-300 mb-8">
              Founded in 2015, StrideX was born from a passion for creating premium sneakers that combine style, comfort, and innovation.
            </p>
            <div className="h-1 w-20 bg-primary mx-auto"></div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="container-custom mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-gray-600 mb-6">
              At StrideX, our mission is to create premium footwear that empowers people to move confidently through life. We believe that the right pair of sneakers can transform not just how you move, but how you feel.
            </p>
            <p className="text-gray-600">
              We're committed to pushing the boundaries of design and technology, while maintaining our dedication to quality, comfort, and style. Every pair of StrideX sneakers is crafted with precision and care, using the finest materials and innovative techniques.
            </p>
          </motion.div>

          <motion.div
            className="rounded-lg overflow-hidden shadow-xl"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <img 
              src="/images/about/mission.jpg" 
              alt="StrideX Mission" 
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-100 py-16 mb-20">
        <div className="container-custom">
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {stats.map((stat, index) => (
              <motion.div 
                key={index} 
                className="bg-white p-6 rounded-lg shadow-md"
                variants={itemVariants}
              >
                <div className="text-primary text-3xl mb-4 flex justify-center">
                  {stat.icon}
                </div>
                <h3 className="text-3xl font-bold mb-2">{stat.value}</h3>
                <p className="text-gray-600">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Values */}
      <section className="container-custom mb-20">
        <SectionTitle 
          title="Our Values" 
          subtitle="The principles that guide everything we do"
          center={true}
        />

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div 
            className="bg-white p-8 rounded-lg shadow-md border-t-4 border-primary"
            variants={itemVariants}
          >
            <h3 className="text-xl font-bold mb-4">Innovation</h3>
            <p className="text-gray-600">
              We constantly push the boundaries of what's possible in footwear design and technology, always seeking new ways to improve comfort, performance, and style.
            </p>
          </motion.div>

          <motion.div 
            className="bg-white p-8 rounded-lg shadow-md border-t-4 border-primary"
            variants={itemVariants}
          >
            <h3 className="text-xl font-bold mb-4">Quality</h3>
            <p className="text-gray-600">
              We're committed to creating products of exceptional quality, using premium materials and meticulous craftsmanship to ensure durability and performance.
            </p>
          </motion.div>

          <motion.div 
            className="bg-white p-8 rounded-lg shadow-md border-t-4 border-primary"
            variants={itemVariants}
          >
            <h3 className="text-xl font-bold mb-4">Sustainability</h3>
            <p className="text-gray-600">
              We're dedicated to reducing our environmental impact through responsible sourcing, eco-friendly materials, and sustainable manufacturing practices.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Team Section */}
      <section className="container-custom mb-20">
        <SectionTitle 
          title="Meet Our Team" 
          subtitle="The passionate people behind StrideX"
          center={true}
        />

        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {teamMembers.map((member, index) => (
            <motion.div 
              key={index} 
              className="bg-white rounded-lg overflow-hidden shadow-md group"
              variants={itemVariants}
              whileHover={{ y: -10 }}
            >
              <div className="h-64 overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-primary font-medium mb-3">{member.role}</p>
                <p className="text-gray-600">{member.bio}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Join Us CTA */}
      <section className="bg-primary text-white py-16">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Join the StrideX Journey</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Be part of our story as we continue to innovate and redefine the future of footwear.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="/careers" className="btn bg-white text-primary hover:bg-gray-100">
                Careers at StrideX
              </a>
              <a href="/contact" className="btn border-2 border-white text-white hover:bg-white hover:text-primary">
                Contact Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;