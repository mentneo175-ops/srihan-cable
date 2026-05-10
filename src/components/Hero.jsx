import React from 'react';
import { motion } from 'framer-motion';
import { Wifi, Zap, Shield } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-red-50">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gradient-to-r from-primary/20 to-secondary/20"
            style={{
              width: Math.random() * 300 + 50,
              height: Math.random() * 300 + 50,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: Math.random() * 5 + 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="inline-block mb-6"
          >
            <Wifi className="w-20 h-20 text-primary" />
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
            Ultra-Fast Broadband Speed
            <br />
            <span className="gradient-text">That Connects Everything</span>
          </h1>

          <div className="flex items-center justify-center space-x-4 mb-8">
            <span className="flex items-center text-lg font-semibold text-gray-700">
              <Zap className="w-5 h-5 text-primary mr-2" /> Fast
            </span>
            <span className="text-gray-400">•</span>
            <span className="flex items-center text-lg font-semibold text-gray-700">
              <Shield className="w-5 h-5 text-primary mr-2" /> Reliable
            </span>
            <span className="text-gray-400">•</span>
            <span className="text-lg font-semibold text-gray-700">Unlimited</span>
          </div>

          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Experience lightning-fast internet speeds with unlimited data and 24/7 support
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-primary to-secondary text-white px-8 py-4 rounded-full text-lg font-semibold shadow-2xl hover:shadow-3xl transition-all neon-glow"
            >
              Get Started
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-primary border-2 border-primary px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:bg-blue-50 transition-all"
            >
              View Plans
            </motion.button>
          </div>
        </motion.div>

        {/* Floating Elements */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute top-1/4 left-10 w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full opacity-20 blur-xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute bottom-1/4 right-10 w-24 h-24 bg-gradient-to-br from-secondary to-primary rounded-full opacity-20 blur-xl"
        />
      </div>
    </section>
  );
};

export default Hero;
