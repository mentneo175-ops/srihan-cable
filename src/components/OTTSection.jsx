import React from 'react';
import { motion } from 'framer-motion';
import { Tv, Play } from 'lucide-react';

const OTTSection = () => {
  const ottAddons = [
    {
      title: 'OTT Addon',
      services: ['PlayboxTV', 'Amazon Prime'],
      price: '₹359/month',
      icon: Play,
      gradient: 'from-orange-500 to-red-500',
    },
    {
      title: 'IPTV Addon',
      services: ['150+ Live TV Channels'],
      price: '₹150/month',
      icon: Tv,
      gradient: 'from-blue-500 to-purple-500',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Entertainment <span className="gradient-text">Add-ons</span>
          </h2>
          <p className="text-xl text-gray-600">Enhance your viewing experience</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {ottAddons.map((addon, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="relative group"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${addon.gradient} rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity`} />
              <div className="relative bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all border border-gray-200">
                <div className={`w-16 h-16 bg-gradient-to-br ${addon.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <addon.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{addon.title}</h3>
                <ul className="space-y-2 mb-6">
                  {addon.services.map((service, i) => (
                    <li key={i} className="text-gray-700 flex items-center">
                      <span className="w-2 h-2 bg-primary rounded-full mr-2" />
                      {service}
                    </li>
                  ))}
                </ul>
                <div className="text-3xl font-bold text-gray-900 mb-6">{addon.price}</div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full bg-gradient-to-r ${addon.gradient} text-white py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all`}
                >
                  Add to Plan
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OTTSection;
