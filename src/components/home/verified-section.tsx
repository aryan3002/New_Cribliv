'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  Shield,
  UserCheck,
  Ban,
  BadgeCheck,
  Camera,
  FileSearch,
  CheckCircle2,
} from 'lucide-react';
import { useLanguageStore } from '@/store';

const verificationPillars = [
  {
    icon: Camera,
    title: 'Property Verification',
    titleHi: 'प्रॉपर्टी सत्यापन',
    description: 'We physically inspect every property to ensure accuracy',
    descriptionHi: 'सटीकता सुनिश्चित करने के लिए हम प्रत्येक प्रॉपर्टी का भौतिक निरीक्षण करते हैं',
    checks: [
      { en: 'Physical inspection', hi: 'भौतिक निरीक्षण' },
      { en: 'Photo verification', hi: 'फोटो सत्यापन' },
      { en: 'Amenity confirmation', hi: 'सुविधा पुष्टि' },
    ],
    color: 'from-[#FF9933] to-[#FFB366]',
  },
  {
    icon: UserCheck,
    title: 'Tenant Verification',
    titleHi: 'किरायेदार सत्यापन',
    description: 'Background checks for complete safety and peace of mind',
    descriptionHi: 'पूर्ण सुरक्षा और मन की शांति के लिए बैकग्राउंड चेक',
    checks: [
      { en: 'ID verification', hi: 'आईडी सत्यापन' },
      { en: 'Employment check', hi: 'रोजगार जांच' },
      { en: 'Reference validation', hi: 'संदर्भ सत्यापन' },
    ],
    color: 'from-[#138808] to-[#1DB954]',
  },
  {
    icon: Ban,
    title: 'No Scammers Policy',
    titleHi: 'नो स्कैमर्स पॉलिसी',
    description: '100% authentic listings with zero tolerance for fraud',
    descriptionHi: 'धोखाधड़ी के लिए शून्य सहिष्णुता के साथ 100% प्रामाणिक लिस्टिंग',
    checks: [
      { en: 'Owner verification', hi: 'मालिक सत्यापन' },
      { en: 'Document validation', hi: 'दस्तावेज़ सत्यापन' },
      { en: 'Anti-fraud measures', hi: 'एंटी-फ्रॉड उपाय' },
    ],
    color: 'from-primary to-blue-500',
  },
];

export function VerifiedSection() {
  const { language } = useLanguageStore();

  const t = (en: string, hi: string) => (language === 'en' ? en : hi);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section id="verified" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#138808]/10 text-[#138808] mb-4">
            <BadgeCheck className="w-5 h-5" />
            <span className="font-semibold">
              {t('CribLiv Verified', 'क्रिबलिव वेरिफाइड')}
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('Trust Built on', 'विश्वास बना है')}{' '}
            <span className="text-gradient">
              {t('Three Pillars', 'तीन स्तंभों पर')}
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t(
              'Every listing on CribLiv goes through our rigorous verification process to ensure you have a safe and authentic renting experience.',
              'क्रिबलिव पर हर लिस्टिंग हमारी कठोर सत्यापन प्रक्रिया से गुजरती है ताकि आपको सुरक्षित और प्रामाणिक किराये का अनुभव मिले।'
            )}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {verificationPillars.map((pillar, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -5 }}
              className="relative group"
            >
              <div className="bg-card rounded-3xl p-8 shadow-lg border h-full overflow-hidden">
                {/* Background Gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${pillar.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                />

                {/* Icon */}
                <div
                  className={`relative w-20 h-20 rounded-2xl bg-gradient-to-br ${pillar.color} flex items-center justify-center mb-6 shadow-lg`}
                >
                  <pillar.icon className="w-10 h-10 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-3">
                  {t(pillar.title, pillar.titleHi)}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {t(pillar.description, pillar.descriptionHi)}
                </p>

                {/* Checklist */}
                <ul className="space-y-3">
                  {pillar.checks.map((check, checkIndex) => (
                    <li
                      key={checkIndex}
                      className="flex items-center gap-3 text-sm"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#138808] flex-shrink-0" />
                      <span>{t(check.en, check.hi)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-[#FF9933]/10 via-white to-[#138808]/10 dark:from-[#FF9933]/5 dark:via-card dark:to-[#138808]/5 border"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '10,000+', label: t('Verified Properties', 'सत्यापित प्रॉपर्टीज') },
              { value: '50,000+', label: t('Verified Tenants', 'सत्यापित किरायेदार') },
              { value: '99.9%', label: t('Satisfaction Rate', 'संतुष्टि दर') },
              { value: '24/7', label: t('Support Available', 'सहायता उपलब्ध') },
            ].map((stat, index) => (
              <div key={index}>
                <div className="text-3xl md:text-4xl font-bold text-gradient">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
