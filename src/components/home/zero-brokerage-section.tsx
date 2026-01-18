'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  Banknote,
  Clock,
  Sparkles,
  IndianRupee,
  TrendingDown,
  Gift,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguageStore } from '@/store';
import Link from 'next/link';

const savingsFeatures = [
  {
    icon: Banknote,
    title: 'No Brokerage Fees',
    titleHi: 'कोई ब्रोकरेज शुल्क नहीं',
    description: 'Save 1-2 months rent that you would typically pay to brokers',
    descriptionHi: 'ब्रोकर्स को आमतौर पर दिए जाने वाले 1-2 महीने का किराया बचाएं',
    saving: '₹15,000 - ₹50,000',
  },
  {
    icon: Clock,
    title: 'Simple & Fast Process',
    titleHi: 'सरल और तेज़ प्रक्रिया',
    description: 'Find and move into your new home within 48-72 hours',
    descriptionHi: '48-72 घंटों के भीतर अपना नया घर खोजें और मूव इन करें',
    saving: '2-3 weeks saved',
  },
  {
    icon: Gift,
    title: 'Additional Services',
    titleHi: 'अतिरिक्त सेवाएं',
    description: 'Exclusive discounts on packers, movers, and home services',
    descriptionHi: 'पैकर्स, मूवर्स और होम सर्विसेज पर विशेष छूट',
    saving: 'Up to 30% off',
  },
];

export function ZeroBrokerageSection() {
  const { language } = useLanguageStore();

  const t = (en: string, hi: string) => (language === 'en' ? en : hi);

  return (
    <section id="savings" className="py-20 bg-muted/30 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FF9933]/10 text-[#FF9933] mb-6">
              <TrendingDown className="w-5 h-5" />
              <span className="font-semibold">
                {t('Zero Brokerage', 'जीरो ब्रोकरेज')}
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              {t('Pure Savings with', 'शुद्ध बचत')}{' '}
              <span className="text-gradient">
                {t('Zero Brokerage', 'जीरो ब्रोकरेज')}
              </span>{' '}
              {t('Fees', 'के साथ')}
            </h2>

            <p className="text-lg text-muted-foreground mb-8">
              {t(
                "Why pay hefty brokerage fees when you can save that money for your new home? With CribLiv, you get direct owner connections and zero middlemen costs.",
                'जब आप उस पैसे को अपने नए घर के लिए बचा सकते हैं तो भारी ब्रोकरेज शुल्क क्यों दें? क्रिबलिव के साथ, आपको सीधे मालिक कनेक्शन और शून्य बिचौलिए लागत मिलती है।'
              )}
            </p>

            {/* Features */}
            <div className="space-y-6 mb-8">
              {savingsFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FF9933] to-[#F97316] flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">
                      {t(feature.title, feature.titleHi)}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-1">
                      {t(feature.description, feature.descriptionHi)}
                    </p>
                    <span className="text-sm font-medium text-[#138808]">
                      {t('Savings:', 'बचत:')} {feature.saving}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            <Link href="/properties">
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#FF9933] to-[#F97316] text-white hover:opacity-90"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                {t('Start Saving Today', 'आज से बचाना शुरू करें')}
              </Button>
            </Link>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Savings Visualization */}
            <div className="relative bg-gradient-to-br from-white to-muted dark:from-card dark:to-muted/50 rounded-3xl p-8 shadow-2xl border">
              {/* Decorative Elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#FF9933]/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[#138808]/20 rounded-full blur-2xl" />

              {/* Money Saved Calculator */}
              <div className="relative">
                <div className="text-center mb-8">
                  <h3 className="text-lg font-semibold mb-2">
                    {t('Your Potential Savings', 'आपकी संभावित बचत')}
                  </h3>
                  <div className="text-5xl md:text-6xl font-bold text-gradient">
                    ₹25,000+
                  </div>
                  <p className="text-muted-foreground mt-2">
                    {t(
                      'Average savings per rental',
                      'प्रति किराये पर औसत बचत'
                    )}
                  </p>
                </div>

                {/* Comparison */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-red-50 dark:bg-red-900/20 rounded-2xl p-4 text-center">
                    <p className="text-sm text-muted-foreground mb-2">
                      {t('With Broker', 'ब्रोकर के साथ')}
                    </p>
                    <div className="text-2xl font-bold text-red-500 line-through">
                      ₹50,000
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {t('(2 months brokerage)', '(2 महीने का ब्रोकरेज)')}
                    </p>
                  </div>
                  <div className="bg-green-50 dark:bg-green-900/20 rounded-2xl p-4 text-center">
                    <p className="text-sm text-muted-foreground mb-2">
                      {t('With CribLiv', 'क्रिबलिव के साथ')}
                    </p>
                    <div className="text-2xl font-bold text-[#138808]">
                      ₹0
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {t('(Zero brokerage)', '(जीरो ब्रोकरेज)')}
                    </p>
                  </div>
                </div>

                {/* Happy Family Illustration */}
                <div className="mt-8 flex justify-center">
                  <div className="relative">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#FF9933]/20 to-[#138808]/20 flex items-center justify-center">
                      <div className="text-6xl">👨‍👩‍👧‍👦</div>
                    </div>
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-[#138808] flex items-center justify-center text-white text-xl"
                    >
                      ✓
                    </motion.div>
                  </div>
                </div>

                <p className="text-center text-sm text-muted-foreground mt-4">
                  {t(
                    'Join 50,000+ happy families who saved with CribLiv',
                    '50,000+ खुश परिवारों से जुड़ें जिन्होंने क्रिबलिव के साथ बचत की'
                  )}
                </p>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 left-1/4 bg-white dark:bg-card rounded-xl p-3 shadow-lg"
            >
              <div className="flex items-center gap-2">
                <IndianRupee className="w-5 h-5 text-[#138808]" />
                <span className="font-semibold text-sm">No Hidden Fees</span>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-4 right-1/4 bg-white dark:bg-card rounded-xl p-3 shadow-lg"
            >
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#FF9933]" />
                <span className="font-semibold text-sm">Quick Move-in</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
