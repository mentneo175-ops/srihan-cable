import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Zap } from 'lucide-react';

const PricingPlans = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');

  const plans = [
    {
      speed: '50 Mbps',
      prices: { monthly: 499, quarterly: 1499, halfYearly: 2745, yearly: 5572 },
      recommended: false,
    },
    {
      speed: '100 Mbps',
      prices: { monthly: 549, quarterly: 1699, halfYearly: 3019, yearly: 6129 },
      recommended: false,
    },
    {
      speed: '150 Mbps',
      prices: { monthly: 948, quarterly: 2899, halfYearly: 5215, yearly: 10587 },
      recommended: true,
    },
    {
      speed: '200 Mbps',
      prices: { monthly: 1098, quarterly: 3299, halfYearly: 6038, yearly: 12259 },
      recommended: false,
    },
    {
      speed: '300 Mbps',
      prices: { monthly: 1647, quarterly: 4999, halfYearly: 9057, yearly: 18388 },
      recommended: false,
    },
    {
      speed: '400 Mbps',
      prices: { monthly: 2196, quarterly: 6599, halfYearly: 12076, yearly: 24518 },
      recommended: false,
    },
  ];

  const billingOptions = [
    { key: 'monthly', label: 'Monthly' },
    { key: 'quarterly', label: 'Quarterly' },
    { key: 'halfYearly', label: 'Half-Yearly' },
    { key: 'yearly', label: 'Yearly' },
  ];

  return (
    <section id="plans" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Choose Your <span className="gradient-text">Perfect Plan</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8">Flexible pricing for every need</p>

          {/* Billing Cycle Selector */}
          <div className="inline-flex bg-white rounded-full p-2 shadow-lg">
            {billingOptions.map((option) => (
              <button
                key={option.key}
                onClick={() => setBillingCycle(option.key)}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  billingCycle === option.key
                    ? 'bg-gradient-to-r from-primary to-secondary text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="relative"
            >
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <span className="bg-gradient-to-r from-primary to-secondary text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg">
                    Recommended
                  </span>
                </div>
              )}
              <div
                className={`relative bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 ${
                  plan.recommended ? 'border-4 border-primary' : 'border border-gray-200'
                }`}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="bg-gradient-to-br from-primary to-secondary text-white px-4 py-2 rounded-lg font-bold text-lg">
                    {plan.speed}
                  </div>
                  <Zap className="w-8 h-8 text-primary" />
                </div>

                <div className="mb-6">
                  <span className="text-5xl font-bold text-gray-900">₹{plan.prices[billingCycle]}</span>
                  <span className="text-gray-600 ml-2">/{billingCycle === 'monthly' ? 'mo' : billingCycle}</span>
                </div>

                <ul className="space-y-3 mb-8">
                  <li className="flex items-center text-gray-700">
                    <Check className="w-5 h-5 text-green-500 mr-2" />
                    Unlimited Data
                  </li>
                  <li className="flex items-center text-gray-700">
                    <Check className="w-5 h-5 text-green-500 mr-2" />
                    24/7 Support
                  </li>
                  <li className="flex items-center text-gray-700">
                    <Check className="w-5 h-5 text-green-500 mr-2" />
                    Free Installation
                  </li>
                  <li className="flex items-center text-gray-700">
                    <Check className="w-5 h-5 text-green-500 mr-2" />
                    No Hidden Charges
                  </li>
                </ul>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-3 rounded-full font-semibold transition-all ${
                    plan.recommended
                      ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg neon-glow'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  Choose Plan
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingPlans;
