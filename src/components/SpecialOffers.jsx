import React from 'react';
import { motion } from 'framer-motion';
import { Gift, Sparkles } from 'lucide-react';

const SpecialOffers = () => {
  const offers = [
    {
      title: 'Pay Quarterly',
      bonus: 'Get 15 Days Free',
      gradient: 'from-blue-500 to-purple-500',
    },
    {
      title: 'Pay Half-Yearly',
      bonus: 'Get 1 Month Free',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Pay Yearly',
      bonus: 'Get 2 Months Free',
      gradient: 'from-pink-500 to-red-500',
    },
  ];

  return (
    <section id="offers" className="py-20 bg-gradient-to-br from-gray-900 to-blue-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Special <span className="text-yellow-400">Offers</span>
          </h2>
          <p className="text-xl text-gray-300">Save more with longer subscriptions</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {offers.map((offer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
              className="relative group"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${offer.gradient} rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity`} />
              <div className="relative bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl">
                <div className="flex justify-center mb-6">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Gift className="w-16 h-16 text-yellow-400" />
                  </motion.div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 text-center">{offer.title}</h3>
                <div className="flex items-center justify-center space-x-2 mb-6">
                  <Sparkles className="w-5 h-5 text-yellow-400" />
                  <p className="text-3xl font-bold text-yellow-400">{offer.bonus}</p>
                  <Sparkles className="w-5 h-5 text-yellow-400" />
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-white text-gray-900 py-3 rounded-full font-semibold hover:bg-yellow-400 transition-colors"
                >
                  Claim Offer
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;
