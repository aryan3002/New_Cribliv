'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  Headphones,
  FileSignature,
  ClipboardList,
  RefreshCw,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguageStore } from '@/store';
import Link from 'next/link';

const careFeatures = [
  {
    icon: ClipboardList,
    title: 'Complete Listing Assistance',
    titleHi: 'पूर्ण लिस्टिंग सहायता',
    description: 'We help you create the perfect listing with professional photos and descriptions',
    descriptionHi: 'हम पेशेवर फ़ोटो और विवरण के साथ परफेक्ट लिस्टिंग बनाने में आपकी मदद करते हैं',
  },
  {
    icon: RefreshCw,
    title: 'All-Inclusive Service',
    titleHi: 'सर्व-समावेशी सेवा',
    description: 'From listing to lease renewal, we handle everything for you',
    descriptionHi: 'लिस्टिंग से लीज रिन्यूअल तक, हम आपके लिए सब कुछ संभालते हैं',
  },
  {
    icon: Headphones,
    title: '24/7 Customer Support',
    titleHi: '24/7 ग्राहक सहायता',
    description: 'Round-the-clock assistance for any queries or concerns',
    descriptionHi: 'किसी भी प्रश्न या चिंता के लिए चौबीसों घंटे सहायता',
  },
  {
    icon: FileSignature,
    title: 'eSign Papers Online',
    titleHi: 'ऑनलाइन ई-साइन पेपर्स',
    description: 'Digital agreement signing - no need for physical paperwork',
    descriptionHi: 'डिजिटल एग्रीमेंट साइनिंग - कोई भौतिक कागजी कार्रवाई नहीं',
  },
];

export function CribLivCareSection() {
  const { language } = useLanguageStore();

  const t = (en: string, hi: string) => (language === 'en' ? en : hi);

  return (
    <section id="care" className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Features */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
              <Headphones className="w-5 h-5" />
              <span className="font-semibold">
                {t('CribLiv Care', 'क्रिबलिव केयर')}
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {t('Premium Services for', 'प्रीमियम सेवाएं')}{' '}
              <span className="text-gradient">
                {t('Property Owners', 'प्रॉपर्टी मालिकों के लिए')}
              </span>
            </h2>

            <p className="text-lg text-muted-foreground mb-8">
              {t(
                'Let us handle the hassle of property management. Focus on what matters while we take care of your rental property.',
                'हमें प्रॉपर्टी मैनेजमेंट की परेशानी संभालने दें। जो मायने रखता है उस पर ध्यान दें जबकि हम आपकी किराये की प्रॉपर्टी का ख्याल रखते हैं।'
              )}
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {careFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm mb-1">
                      {t(feature.title, feature.titleHi)}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {t(feature.description, feature.descriptionHi)}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <Link href="/list-property">
              <Button size="lg" className="group">
                {t('Get Started as Owner', 'मालिक के रूप में शुरू करें')}
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>

          {/* Right - Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-3xl p-8">
              {/* Dashboard Preview */}
              <div className="bg-card rounded-2xl shadow-xl border overflow-hidden">
                {/* Header */}
                <div className="bg-primary/5 px-6 py-4 border-b">
                  <h3 className="font-semibold">
                    {t('Owner Dashboard', 'मालिक डैशबोर्ड')}
                  </h3>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { label: t('Active Listings', 'सक्रिय लिस्टिंग'), value: '3' },
                      { label: t('Inquiries', 'पूछताछ'), value: '12' },
                      { label: t('Visits Scheduled', 'विज़िट शेड्यूल्ड'), value: '5' },
                    ].map((stat, index) => (
                      <div
                        key={index}
                        className="text-center p-3 bg-muted rounded-xl"
                      >
                        <div className="text-2xl font-bold text-primary">
                          {stat.value}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Recent Activity */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-medium">
                      {t('Recent Activity', 'हाल की गतिविधि')}
                    </h4>
                    {[
                      {
                        text: 'New inquiry for 2BHK in Bandra',
                        textHi: 'बांद्रा में 2BHK के लिए नई पूछताछ',
                        time: '2 mins ago',
                      },
                      {
                        text: 'Visit scheduled for tomorrow',
                        textHi: 'कल के लिए विज़िट शेड्यूल्ड',
                        time: '1 hour ago',
                      },
                      {
                        text: 'Rent payment received',
                        textHi: 'किराया भुगतान प्राप्त',
                        time: '1 day ago',
                      },
                    ].map((activity, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                      >
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#138808]" />
                          <span className="text-sm">
                            {t(activity.text, activity.textHi)}
                          </span>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {activity.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-8 -right-8 w-32 h-32 border-4 border-primary/20 rounded-full"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                className="absolute -bottom-6 -left-6 w-24 h-24 border-4 border-[#138808]/20 rounded-full"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
