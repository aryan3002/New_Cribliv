'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PropertyCard } from '@/components/property/property-card';
import { useLanguageStore } from '@/store';
import { getFeaturedProperties } from '@/data/properties';
import Link from 'next/link';

export function FeaturedPropertiesSection() {
  const { language } = useLanguageStore();
  const featuredProperties = getFeaturedProperties();

  const t = (en: string, hi: string) => (language === 'en' ? en : hi);

  return (
    <section id="featured" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FF9933]/10 text-[#FF9933] mb-4">
              <Building2 className="w-5 h-5" />
              <span className="font-semibold">
                {t('Featured Properties', 'विशेष रुप से प्रदर्शित प्रॉपर्टी')}
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              {t('Handpicked Homes', 'चुनिंदा घर')}{' '}
              <span className="text-gradient">{t('for You', 'आपके लिए')}</span>
            </h2>
            <p className="text-muted-foreground">
              {t(
                'Explore our top verified properties across India',
                'भारत भर में हमारी शीर्ष सत्यापित प्रॉपर्टी देखें'
              )}
            </p>
          </div>
          <Link href="/properties">
            <Button variant="outline" className="group">
              {t('View All Properties', 'सभी प्रॉपर्टी देखें')}
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProperties.map((property, index) => (
            <PropertyCard key={property.id} property={property} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
