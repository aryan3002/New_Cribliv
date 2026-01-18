'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Home,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Send,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { useLanguageStore } from '@/store';
import { SITE_CONFIG, FOOTER_LINKS, PARTNERS } from '@/lib/constants';

export function Footer() {
  const { language } = useLanguageStore();
  const [email, setEmail] = React.useState('');

  const t = (en: string, hi: string) => (language === 'en' ? en : hi);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter signup
    console.log('Newsletter signup:', email);
    setEmail('');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <footer className="bg-muted/50 border-t">
      {/* Partners Section */}
      <div className="border-b">
        <div className="container mx-auto px-4 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h3 className="text-2xl font-bold mb-2">
              {t('Our Partners & Affiliations', 'हमारे साझेदार और संबद्धता')}
            </h3>
            <p className="text-muted-foreground">
              {t(
                'Backed by leading institutions and government initiatives',
                'अग्रणी संस्थानों और सरकारी पहलों द्वारा समर्थित'
              )}
            </p>
          </motion.div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {PARTNERS.map((partner, index) => (
              <motion.div
                key={partner.name}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="flex flex-col items-center p-4 rounded-xl bg-background shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-3">
                  <span className="text-2xl font-bold text-muted-foreground">
                    {partner.name.charAt(0)}
                  </span>
                </div>
                <h4 className="font-semibold text-sm text-center">
                  {partner.name}
                </h4>
                <p className="text-xs text-muted-foreground">
                  {t(partner.type, partner.typeHi)}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF9933] to-[#F97316] flex items-center justify-center">
                <Home className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold">
                <span className="text-gradient">Crib</span>
                <span className="text-foreground">Liv</span>
              </span>
            </Link>
            <p className="text-muted-foreground mb-4 max-w-sm">
              {t(
                "India's most trusted property rental platform with zero brokerage. Find your perfect home hassle-free.",
                'भारत का सबसे भरोसेमंद किराये का प्लेटफॉर्म, जीरो ब्रोकरेज के साथ। बिना किसी परेशानी के अपना सपनों का घर खोजें।'
              )}
            </p>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Mumbai, Delhi, Bangalore, Pune & more</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <a
                  href={`tel:+${SITE_CONFIG.whatsappNumber}`}
                  className="hover:text-foreground"
                >
                  +91 120 325 1801
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <a
                  href={`mailto:${SITE_CONFIG.supportEmail}`}
                  className="hover:text-foreground"
                >
                  {SITE_CONFIG.supportEmail}
                </a>
              </div>
            </div>
          </div>

          {/* Get Started */}
          <div>
            <h4 className="font-semibold mb-4">
              {t('Get Started', 'शुरू करें')}
            </h4>
            <ul className="space-y-2">
              {FOOTER_LINKS.getStarted.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {t(link.label, link.labelHi)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sections */}
          <div>
            <h4 className="font-semibold mb-4">{t('Sections', 'अनुभाग')}</h4>
            <ul className="space-y-2">
              {FOOTER_LINKS.sections.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {t(link.label, link.labelHi)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4">{t('Support', 'सहायता')}</h4>
            <ul className="space-y-2">
              {FOOTER_LINKS.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {t(link.label, link.labelHi)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-[#FF9933]/10 to-[#138808]/10 border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="font-semibold text-lg">
                {t('Subscribe to our Newsletter', 'हमारे न्यूज़लेटर की सदस्यता लें')}
              </h4>
              <p className="text-muted-foreground text-sm">
                {t(
                  'Get the latest property listings and updates directly in your inbox',
                  'नवीनतम प्रॉपर्टी लिस्टिंग और अपडेट सीधे अपने इनबॉक्स में प्राप्त करें'
                )}
              </p>
            </div>
            <form
              onSubmit={handleNewsletterSubmit}
              className="flex gap-2 w-full md:w-auto"
            >
              <Input
                type="email"
                placeholder={t('Enter your email', 'अपना ईमेल दर्ज करें')}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="min-w-[250px]"
                required
              />
              <Button
                type="submit"
                className="bg-gradient-to-r from-[#FF9933] to-[#F97316] text-white"
              >
                <Send className="w-4 h-4 mr-2" />
                {t('Subscribe', 'सदस्यता लें')}
              </Button>
            </form>
          </div>
        </div>

        {/* Social Links & Copyright */}
        <Separator className="my-8" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            {[
              { icon: Facebook, href: '#' },
              { icon: Twitter, href: '#' },
              { icon: Instagram, href: '#' },
              { icon: Linkedin, href: '#' },
              { icon: Youtube, href: '#' },
            ].map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
          <p className="text-muted-foreground text-sm text-center">
            {SITE_CONFIG.company} © {SITE_CONFIG.year}.{' '}
            {t('All rights reserved.', 'सर्वाधिकार सुरक्षित।')}
          </p>
        </div>
      </div>
    </footer>
  );
}
