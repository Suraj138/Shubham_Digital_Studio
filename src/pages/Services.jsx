import React from 'react';
import { motion } from 'framer-motion';

const services = [
  { title: 'Photography', description: 'Capture moments with professional-grade photography services.', icon: '📸' },
  { title: 'Videography', description: 'High-quality videos for events, products, and promotions.', icon: '🎥' },
  { title: 'Photo Editing', description: 'Bring your photos to life with stunning edits.', icon: '🖌️' },
  { title: 'Album Design', description: 'Beautifully designed albums for your cherished memories.', icon: '📚' },
  { title: 'Wedding Photography', description: 'Experienced photographers to capture your big day.', icon: '💍' },
  { title: 'Birthday Party Photography', description: 'Fun and vibrant birthday memories.', icon: '🎂' },
  { title: 'Candid Photography', description: 'Natural, unposed photography moments.', icon: '📷' },
  { title: 'Children & Baby Photography', description: 'Adorable and playful shots of your kids.', icon: '👶' },
  { title: 'Maternity Photography', description: 'Capture the beauty of motherhood.', icon: '🤰' },
  { title: 'Fashion & Model Shoots', description: 'Stylish and professional modeling portfolios.', icon: '👗' },
  { title: 'Event Coverage', description: 'Full photo & video coverage for any event.', icon: '🎊' },
  { title: 'Outdoor Shoots', description: 'Beautiful outdoor natural light photography.', icon: '🏞️' },
  { title: 'Video Editing', description: 'Cinematic editing to polish your videos.', icon: '✂️' },
  { title: 'Wedding Video Shooting', description: 'Professional wedding films & highlights.', icon: '🎥' },
];

const Services = () => {
  const isMobile = window.innerWidth <= 768;

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-100 text-center">
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold text-gray-800 mb-2"
      >
        Our Services
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="text-gray-600 max-w-2xl mx-auto mb-12 text-sm sm:text-base"
      >
        We offer professional photography, videography, and editing services tailored for weddings, birthdays, fashion shoots, and more — ensuring your memories are beautifully preserved.
      </motion.p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 px-4 max-w-7xl mx-auto">
        {services.map((service, index) => {
          const animationVariant = isMobile
            ? {
                hidden: { opacity: 0, x: index % 2 === 0 ? -80 : 80 },
                visible: { opacity: 1, x: 0 },
              }
            : {
                hidden: { opacity: 0, y: 60, rotateX: -20, scale: 0.9 },
                visible: { opacity: 1, y: 0, rotateX: 0, scale: 1 },
              };

          return (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={animationVariant}
              transition={{
                type: 'spring',
                stiffness: 100,
                damping: 20,
                delay: index * 0.07,
              }}
              className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col items-center text-center shadow-md transition-all duration-300 group hover:scale-105 hover:shadow-indigo-200 hover:shadow-xl"
            >
              <motion.div
                whileHover={{ rotate: 10, scale: 1.2 }}
                transition={{ type: 'spring', stiffness: 200 }}
                className="text-4xl mb-4"
              >
                {service.icon}
              </motion.div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm">{service.description}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Services;
