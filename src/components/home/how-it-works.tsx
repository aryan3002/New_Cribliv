'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Home,
  CheckCircle2,
  Key,
  Building2,
  FileText,
  Users,
  Handshake,
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useLanguageStore } from '@/store';
import { cn } from '@/lib/utils';

const tenantSteps = [
  {
    icon: Search,
    title: 'Explore Verified Homes',
    titleHi: 'सत्यापित घर खोजें',
    description:
      'Browse through our extensive collection of verified properties across major Indian cities.',
    descriptionHi:
      'प्रमुख भारतीय शहरों में हमारे व्यापक सत्यापित प्रॉपर्टी संग्रह में ब्राउज़ करें।',
    color: 'from-[#FF9933] to-[#FFB366]',
  },
  {
    icon: Home,
    title: 'Select and Book Your Home',
    titleHi: 'अपना घर चुनें और बुक करें',
    description:
      'Found your perfect match? Schedule a visit or book directly through our platform.',
    descriptionHi:
      'अपना परफेक्ट घर मिल गया? विज़िट शेड्यूल करें या हमारे प्लेटफॉर्म से सीधे बुक करें।',
    color: 'from-[#138808] to-[#1DB954]',
  },
  {
    icon: CheckCircle2,
    title: 'Fast Confirmation & Verification',
    titleHi: 'तेज़ पुष्टि और सत्यापन',
    description:
      'Quick background verification and documentation. Get confirmed within 24-48 hours.',
    descriptionHi:
      'त्वरित बैकग्राउंड वेरिफिकेशन और डॉक्यूमेंटेशन। 24-48 घंटे में पुष्टि पाएं।',
    color: 'from-primary to-blue-500',
  },
  {
    icon: Key,
    title: 'Move In Hassle-Free',
    titleHi: 'बिना परेशानी के मूव इन करें',
    description:
      'Complete the formalities, get your keys, and move into your new home stress-free!',
    descriptionHi:
      'फॉर्मैलिटीज पूरी करें, चाबी प्राप्त करें, और तनाव-मुक्त अपने नए घर में मूव करें!',
    color: 'from-purple-500 to-pink-500',
  },
];

const ownerSteps = [
  {
    icon: Building2,
    title: 'List Your Property',
    titleHi: 'अपनी प्रॉपर्टी लिस्ट करें',
    description:
      'Add your property details, photos, and set your preferred rent. It takes just 5 minutes!',
    descriptionHi:
      'अपनी प्रॉपर्टी का विवरण, फ़ोटो जोड़ें और अपना पसंदीदा किराया सेट करें। बस 5 मिनट लगेंगे!',
    color: 'from-[#FF9933] to-[#FFB366]',
  },
  {
    icon: FileText,
    title: 'Verification Process',
    titleHi: 'सत्यापन प्रक्रिया',
    description:
      'Our team will verify your property and documents to ensure authenticity.',
    descriptionHi:
      'हमारी टीम प्रामाणिकता सुनिश्चित करने के लिए आपकी प्रॉपर्टी और दस्तावेज़ों का सत्यापन करेगी।',
    color: 'from-[#138808] to-[#1DB954]',
  },
  {
    icon: Users,
    title: 'Connect with Tenants',
    titleHi: 'किरायेदारों से जुड़ें',
    description:
      'Receive inquiries from verified tenants. Chat, schedule visits, and find the right fit.',
    descriptionHi:
      'सत्यापित किरायेदारों से पूछताछ प्राप्त करें। चैट करें, विज़िट शेड्यूल करें और सही मैच खोजें।',
    color: 'from-primary to-blue-500',
  },
  {
    icon: Handshake,
    title: 'Seal the Deal',
    titleHi: 'डील पक्की करें',
    description:
      'Finalize the agreement with digital signatures. Get your rent directly in your account.',
    descriptionHi:
      'डिजिटल हस्ताक्षर के साथ एग्रीमेंट फाइनल करें। अपना किराया सीधे अपने खाते में पाएं।',
    color: 'from-purple-500 to-pink-500',
  },
];

export function HowItWorksSection() {
  const { language } = useLanguageStore();
  const [activeTab, setActiveTab] = React.useState('tenants');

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

  const steps = activeTab === 'tenants' ? tenantSteps : ownerSteps;

  return (
    <section id="how-it-works" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('How', 'यह')}{' '}
            <span className="text-gradient">{t('CribLiv', 'क्रिबलिव')}</span>{' '}
            {t('Works', 'कैसे काम करता है')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t(
              'Simple steps to find your perfect home or list your property with zero hassle',
              'अपना परफेक्ट घर खोजने या बिना किसी परेशानी के अपनी प्रॉपर्टी लिस्ट करने के सरल कदम'
            )}
          </p>
        </motion.div>

        <Tabs
          defaultValue="tenants"
          className="w-full"
          onValueChange={setActiveTab}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mb-12"
          >
            <TabsList className="grid w-full max-w-md grid-cols-2 h-14 p-1 bg-muted">
              <TabsTrigger
                value="tenants"
                className="h-12 rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#FF9933] data-[state=active]:to-[#F97316] data-[state=active]:text-white"
              >
                <Home className="w-5 h-5 mr-2" />
                {t('For Tenants', 'किरायेदारों के लिए')}
              </TabsTrigger>
              <TabsTrigger
                value="owners"
                className="h-12 rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#138808] data-[state=active]:to-[#1DB954] data-[state=active]:text-white"
              >
                <Building2 className="w-5 h-5 mr-2" />
                {t('For Owners', 'मालिकों के लिए')}
              </TabsTrigger>
            </TabsList>
          </motion.div>

          <TabsContent value="tenants">
            <motion.div
              key="tenants"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {tenantSteps.map((step, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.03, y: -5 }}
                  className="relative"
                >
                  {/* Connector Line */}
                  {index < tenantSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-12 left-[calc(50%+40px)] w-[calc(100%-80px)] h-0.5 bg-gradient-to-r from-muted-foreground/30 to-muted-foreground/30" />
                  )}

                  <div className="bg-card rounded-2xl p-6 shadow-sm border h-full">
                    {/* Step Number */}
                    <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-gradient-to-r from-[#FF9933] to-[#F97316] text-white flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>

                    {/* Icon */}
                    <div
                      className={cn(
                        'w-16 h-16 rounded-2xl bg-gradient-to-br flex items-center justify-center mb-4',
                        step.color
                      )}
                    >
                      <step.icon className="w-8 h-8 text-white" />
                    </div>

                    {/* Content */}
                    <h3 className="text-lg font-semibold mb-2">
                      {t(step.title, step.titleHi)}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {t(step.description, step.descriptionHi)}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="owners">
            <motion.div
              key="owners"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {ownerSteps.map((step, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.03, y: -5 }}
                  className="relative"
                >
                  {/* Connector Line */}
                  {index < ownerSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-12 left-[calc(50%+40px)] w-[calc(100%-80px)] h-0.5 bg-gradient-to-r from-muted-foreground/30 to-muted-foreground/30" />
                  )}

                  <div className="bg-card rounded-2xl p-6 shadow-sm border h-full">
                    {/* Step Number */}
                    <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-gradient-to-r from-[#138808] to-[#1DB954] text-white flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>

                    {/* Icon */}
                    <div
                      className={cn(
                        'w-16 h-16 rounded-2xl bg-gradient-to-br flex items-center justify-center mb-4',
                        step.color
                      )}
                    >
                      <step.icon className="w-8 h-8 text-white" />
                    </div>

                    {/* Content */}
                    <h3 className="text-lg font-semibold mb-2">
                      {t(step.title, step.titleHi)}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {t(step.description, step.descriptionHi)}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
