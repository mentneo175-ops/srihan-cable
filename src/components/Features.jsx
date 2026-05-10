import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Database, Headphones, Shield } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Zap,
      title: 'High Speed Internet',
      description: 'Lightning-fast speeds up to 400 Mbps for seamless browsing and streaming',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Database,
      title: 'Unlimited Data',
      description: 'No data caps, no throttling. Enjoy truly unlimited internet',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: Headphones,
      title: '24x7 Support',
      description: 'Round-the-clock customer support to assist you anytime',
      color: 'from-red-500 to-red-600',
    },
    {
      icon: Shield,
      title: 'Reliable & Secure',
      description: '99.9% uptime with enterprise-grade security for your peace of mind',
      color: 'from-green-500 to-green-600',
    },
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Choose <span className="gradient-text">Srihan Cable</span>
          </h2>
          <p className="text-xl text-gray-600">Premium features for the best internet experience</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative group"
            >
              <div className="bg-gradient-to-br from-blue-50 to-red-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
