'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  MapPin,
  Home,
  Building,
  ChevronDown,
  Sparkles,
  Shield,
  BadgeCheck,
  TrendingUp,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { useLanguageStore, useSearchStore } from '@/store';
import { CITIES } from '@/lib/constants';
import { cn } from '@/lib/utils';

const popularLocalities = [
  { city: 'mumbai', locality: 'Bandra West', count: 234 },
  { city: 'bangalore', locality: 'Koramangala', count: 189 },
  { city: 'delhi', locality: 'Connaught Place', count: 156 },
  { city: 'pune', locality: 'Viman Nagar', count: 145 },
  { city: 'hyderabad', locality: 'Gachibowli', count: 132 },
  { city: 'gurugram', locality: 'DLF Phase 3', count: 128 },
];

export function HeroSection() {
  const { language } = useLanguageStore();
  const { searchQuery, setSearchQuery, searchType, setSearchType, addRecentSearch } =
    useSearchStore();
  const [open, setOpen] = React.useState(false);
  const [selectedCity, setSelectedCity] = React.useState('');

  const t = (en: string, hi: string) => (language === 'en' ? en : hi);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      addRecentSearch(searchQuery);
      // Navigate to properties page with search query
      window.location.href = `/properties?q=${encodeURIComponent(searchQuery)}&type=${searchType}`;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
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

  const floatingVariants = {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut' as const,
      },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-hero">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/4 -left-32 w-96 h-96 bg-[#FF9933]/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 10, repeat: Infinity, delay: 1 }}
          className="absolute bottom-1/4 -right-32 w-96 h-96 bg-[#138808]/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{ duration: 6, repeat: Infinity, delay: 2 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl"
        />

        {/* Floating Icons */}
        <motion.div
          variants={floatingVariants}
          animate="animate"
          className="absolute top-32 left-[15%] hidden lg:block"
        >
          <div className="w-16 h-16 rounded-2xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg flex items-center justify-center">
            <Home className="w-8 h-8 text-[#FF9933]" />
          </div>
        </motion.div>
        <motion.div
          variants={floatingVariants}
          animate="animate"
          transition={{ delay: 1 }}
          className="absolute top-48 right-[10%] hidden lg:block"
        >
          <div className="w-14 h-14 rounded-2xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg flex items-center justify-center">
            <Shield className="w-7 h-7 text-[#138808]" />
          </div>
        </motion.div>
        <motion.div
          variants={floatingVariants}
          animate="animate"
          transition={{ delay: 2 }}
          className="absolute bottom-48 left-[10%] hidden lg:block"
        >
          <div className="w-12 h-12 rounded-xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg flex items-center justify-center">
            <BadgeCheck className="w-6 h-6 text-primary" />
          </div>
        </motion.div>
      </div>

      {/* Main Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container mx-auto px-4 pt-24 pb-12 relative z-10"
      >
        <div className="max-w-4xl mx-auto text-center">
          {/* Trust Badges */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-3 mb-8"
          >
            <Badge
              variant="secondary"
              className="px-4 py-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm"
            >
              <BadgeCheck className="w-4 h-4 mr-2 text-[#138808]" />
              {t('100% Verified Listings', '100% सत्यापित लिस्टिंग')}
            </Badge>
            <Badge
              variant="secondary"
              className="px-4 py-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm"
            >
              <TrendingUp className="w-4 h-4 mr-2 text-[#FF9933]" />
              {t('50,000+ Happy Tenants', '50,000+ खुश किरायेदार')}
            </Badge>
            <Badge
              variant="secondary"
              className="px-4 py-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm"
            >
              <Sparkles className="w-4 h-4 mr-2 text-primary" />
              {t('Zero Brokerage', 'जीरो ब्रोकरेज')}
            </Badge>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6"
          >
            {t('Find Your Perfect', 'अपना परफेक्ट')}{' '}
            <span className="text-gradient">{t('Home', 'घर')}</span>
            <br />
            {t('with Zero Brokerage', 'खोजें बिना किसी ब्रोकरेज के')}
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
          >
            {t(
              "India's most trusted property rental platform. Discover verified homes, PGs, and apartments across major cities.",
              'भारत का सबसे भरोसेमंद किराये का प्लेटफॉर्म। प्रमुख शहरों में सत्यापित घर, पीजी और अपार्टमेंट खोजें।'
            )}
          </motion.p>

          {/* Search Type Toggle */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center gap-4 mb-6"
          >
            <Button
              variant={searchType === 'home' ? 'default' : 'outline'}
              size="lg"
              onClick={() => setSearchType('home')}
              className={cn(
                'rounded-full px-8 transition-all',
                searchType === 'home' &&
                  'bg-gradient-to-r from-[#FF9933] to-[#F97316] text-white shadow-lg'
              )}
            >
              <Home className="w-5 h-5 mr-2" />
              {t('Find a Home', 'घर खोजें')}
            </Button>
            <Button
              variant={searchType === 'pg' ? 'default' : 'outline'}
              size="lg"
              onClick={() => setSearchType('pg')}
              className={cn(
                'rounded-full px-8 transition-all',
                searchType === 'pg' &&
                  'bg-gradient-to-r from-[#FF9933] to-[#F97316] text-white shadow-lg'
              )}
            >
              <Building className="w-5 h-5 mr-2" />
              {t('Find a PG', 'पीजी खोजें')}
            </Button>
          </motion.div>

          {/* Search Bar */}
          <motion.div variants={itemVariants}>
            <form onSubmit={handleSearch}>
              <div className="glass rounded-2xl p-2 md:p-3 shadow-xl max-w-3xl mx-auto">
                <div className="flex flex-col md:flex-row gap-2 md:gap-3">
                  {/* City Selector */}
                  <Popover open={open} onOpenChange={setOpen}>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={open}
                        className="justify-between w-full md:w-[200px] h-12 rounded-xl bg-background"
                      >
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-2 text-[#FF9933]" />
                          {selectedCity
                            ? CITIES.find((c) => c.value === selectedCity)
                                ?.label
                            : t('Select City', 'शहर चुनें')}
                        </div>
                        <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[200px] p-0">
                      <Command>
                        <CommandInput
                          placeholder={t('Search city...', 'शहर खोजें...')}
                        />
                        <CommandList>
                          <CommandEmpty>
                            {t('No city found.', 'कोई शहर नहीं मिला।')}
                          </CommandEmpty>
                          <CommandGroup>
                            {CITIES.map((city) => (
                              <CommandItem
                                key={city.value}
                                value={city.value}
                                onSelect={(value) => {
                                  setSelectedCity(value);
                                  setOpen(false);
                                }}
                              >
                                {language === 'en' ? city.label : city.labelHi}
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        </CommandList>
                      </Command>
                    </PopoverContent>
                  </Popover>

                  {/* Search Input */}
                  <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder={t(
                        'Search by locality, landmark, or property name...',
                        'लोकैलिटी, लैंडमार्क या प्रॉपर्टी नाम से खोजें...'
                      )}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-12 h-12 rounded-xl border-0 bg-background text-base"
                    />
                  </div>

                  {/* Search Button */}
                  <Button
                    type="submit"
                    size="lg"
                    className="h-12 px-8 rounded-xl bg-gradient-to-r from-[#FF9933] to-[#F97316] hover:opacity-90 text-white shadow-md"
                  >
                    <Search className="w-5 h-5 md:mr-2" />
                    <span className="hidden md:inline">
                      {t('Search', 'खोजें')}
                    </span>
                  </Button>
                </div>
              </div>
            </form>
          </motion.div>

          {/* Popular Localities */}
          <motion.div variants={itemVariants} className="mt-8">
            <p className="text-sm text-muted-foreground mb-3">
              {t('Popular Localities', 'लोकप्रिय इलाके')}
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {popularLocalities.map((item, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setSearchQuery(item.locality);
                    setSelectedCity(item.city);
                  }}
                  className="px-4 py-2 rounded-full bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm border hover:border-primary transition-colors text-sm"
                >
                  {item.locality}
                  <span className="text-muted-foreground ml-1">
                    ({item.count})
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-3xl mx-auto"
          >
            {[
              { value: '20+', label: t('Cities', 'शहर') },
              { value: '10K+', label: t('Properties', 'प्रॉपर्टीज') },
              { value: '50K+', label: t('Happy Tenants', 'खुश किरायेदार') },
              { value: '₹0', label: t('Brokerage', 'ब्रोकरेज') },
            ].map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="p-4 rounded-2xl bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm"
              >
                <div className="text-2xl md:text-3xl font-bold text-gradient">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center text-muted-foreground"
        >
          <span className="text-sm mb-2">{t('Scroll to explore', 'स्क्रॉल करें')}</span>
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </motion.div>
    </section>
  );
}
