import React from 'react';
import { motion } from 'framer-motion';
import { Video, Gamepad2, Phone, Download, Shield, Tv } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    { icon: Video, title: 'Smooth 4K Streaming', color: 'from-red-500 to-pink-500' },
    { icon: Gamepad2, title: 'Lag-Free Gaming', color: 'from-purple-500 to-indigo-500' },
    { icon: Phone, title: 'Seamless Video Calls', color: 'from-blue-500 to-cyan-500' },
    { icon: Download, title: 'Fast Downloads', color: 'from-green-500 to-emerald-500' },
    { icon: Shield, title: 'Secure Connection', color: 'from-yellow-500 to-orange-500' },
    { icon: Tv, title: 'Unlimited Entertainment', color: 'from-pink-500 to-rose-500' },
  ];

  const stats = [
    { number: '10K+', label: 'Happy Customers' },
    { number: '99.9%', label: 'Uptime' },
    { number: '24/7', label: 'Support' },
    { number: '400', label: 'Mbps Speed' },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Why Choose <span className="text-yellow-400">Srihan Cable</span>
          </h2>
          <p className="text-xl text-gray-300">Experience the difference with premium features</p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="text-center"
            >
              <div className={`w-20 h-20 mx-auto bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-4 shadow-2xl`}>
                <feature.icon className="w-10 h-10 text-white" />
              </div>
              <p className="text-white font-semibold text-sm">{feature.title}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats Counter */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3, type: 'spring' }}
                  className="text-4xl md:text-5xl font-bold text-yellow-400 mb-2"
                >
                  {stat.number}
                </motion.div>
                <p className="text-gray-300 font-medium">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
