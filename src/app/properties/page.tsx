'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  SlidersHorizontal,
  Grid3X3,
  List,
  X,
  ChevronDown,
  MapPin,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { WhatsAppButton } from '@/components/layout/whatsapp-button';
import { PropertyCard } from '@/components/property/property-card';
import { mockProperties } from '@/data/properties';
import {
  useLanguageStore,
  useFilterStore,
  useSearchStore,
} from '@/store';
import {
  CITIES,
  PROPERTY_TYPES,
  BHK_TYPES,
  FURNISHING_TYPES,
  AMENITIES,
  formatPrice,
} from '@/lib/constants';
import { PropertyFilters, Property } from '@/types';
import { cn } from '@/lib/utils';

export default function PropertiesPage() {
  const { language } = useLanguageStore();
  const { filters, updateFilter, resetFilters } = useFilterStore();
  const { searchQuery, setSearchQuery } = useSearchStore();
  
  const [viewMode, setViewMode] = React.useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = React.useState('newest');
  const [priceRange, setPriceRange] = React.useState([0, 200000]);
  const [filteredProperties, setFilteredProperties] = React.useState<Property[]>(mockProperties);

  const t = (en: string, hi: string) => (language === 'en' ? en : hi);

  // Filter properties
  React.useEffect(() => {
    let result = [...mockProperties];

    // Search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.locality.toLowerCase().includes(query) ||
          p.city.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    // City filter
    if (filters.city) {
      result = result.filter((p) => p.city === filters.city);
    }

    // Property type filter
    if (filters.propertyType && filters.propertyType.length > 0) {
      result = result.filter((p) => filters.propertyType?.includes(p.type));
    }

    // BHK filter
    if (filters.bhk && filters.bhk.length > 0) {
      result = result.filter((p) => filters.bhk?.includes(p.bhk));
    }

    // Furnishing filter
    if (filters.furnishing && filters.furnishing.length > 0) {
      result = result.filter((p) => filters.furnishing?.includes(p.furnishing));
    }

    // Price range filter
    result = result.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    // Boolean filters
    if (filters.isPetFriendly) {
      result = result.filter((p) => p.isPetFriendly);
    }
    if (filters.isBachelorFriendly) {
      result = result.filter((p) => p.isBachelorFriendly);
    }
    if (filters.isVastuCompliant) {
      result = result.filter((p) => p.isVastuCompliant);
    }
    if (filters.vegetarianOnly) {
      result = result.filter((p) => p.vegetarianOnly);
    }
    if (filters.nearMetro) {
      result = result.filter((p) => p.nearMetro);
    }
    if (filters.isVerified) {
      result = result.filter((p) => p.isVerified);
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      case 'popular':
        result.sort((a, b) => b.views - a.views);
        break;
    }

    setFilteredProperties(result);
  }, [searchQuery, filters, priceRange, sortBy]);

  const activeFiltersCount = React.useMemo(() => {
    let count = 0;
    if (filters.city) count++;
    if (filters.propertyType?.length) count++;
    if (filters.bhk?.length) count++;
    if (filters.furnishing?.length) count++;
    if (filters.isPetFriendly) count++;
    if (filters.isBachelorFriendly) count++;
    if (filters.isVastuCompliant) count++;
    if (filters.vegetarianOnly) count++;
    if (filters.nearMetro) count++;
    if (filters.isVerified) count++;
    return count;
  }, [filters]);

  const FiltersContent = () => (
    <div className="space-y-6">
      {/* City */}
      <div>
        <Label className="text-sm font-medium mb-2 block">
          {t('City', 'शहर')}
        </Label>
        <Select
          value={filters.city || ''}
          onValueChange={(value) => updateFilter('city', value as any)}
        >
          <SelectTrigger>
            <SelectValue placeholder={t('Select city', 'शहर चुनें')} />
          </SelectTrigger>
          <SelectContent>
            {CITIES.map((city) => (
              <SelectItem key={city.value} value={city.value}>
                {language === 'en' ? city.label : city.labelHi}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Price Range */}
      <div>
        <Label className="text-sm font-medium mb-2 block">
          {t('Price Range', 'कीमत सीमा')}
        </Label>
        <div className="px-2">
          <Slider
            value={priceRange}
            onValueChange={setPriceRange}
            min={0}
            max={200000}
            step={1000}
            className="mb-2"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{formatPrice(priceRange[0])}</span>
            <span>{formatPrice(priceRange[1])}</span>
          </div>
        </div>
      </div>

      <Separator />

      {/* Property Type */}
      <div>
        <Label className="text-sm font-medium mb-2 block">
          {t('Property Type', 'प्रॉपर्टी प्रकार')}
        </Label>
        <div className="grid grid-cols-2 gap-2">
          {PROPERTY_TYPES.map((type) => (
            <div key={type.value} className="flex items-center space-x-2">
              <Checkbox
                id={type.value}
                checked={filters.propertyType?.includes(type.value) || false}
                onCheckedChange={(checked) => {
                  const current = filters.propertyType || [];
                  if (checked) {
                    updateFilter('propertyType', [...current, type.value]);
                  } else {
                    updateFilter(
                      'propertyType',
                      current.filter((t) => t !== type.value)
                    );
                  }
                }}
              />
              <label htmlFor={type.value} className="text-sm cursor-pointer">
                {language === 'en' ? type.label : type.labelHi}
              </label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* BHK */}
      <div>
        <Label className="text-sm font-medium mb-2 block">
          {t('BHK Configuration', 'BHK विन्यास')}
        </Label>
        <div className="flex flex-wrap gap-2">
          {BHK_TYPES.slice(0, 6).map((bhk) => (
            <Badge
              key={bhk.value}
              variant={
                filters.bhk?.includes(bhk.value) ? 'default' : 'outline'
              }
              className="cursor-pointer"
              onClick={() => {
                const current = filters.bhk || [];
                if (current.includes(bhk.value)) {
                  updateFilter(
                    'bhk',
                    current.filter((b) => b !== bhk.value)
                  );
                } else {
                  updateFilter('bhk', [...current, bhk.value]);
                }
              }}
            >
              {bhk.label}
            </Badge>
          ))}
        </div>
      </div>

      <Separator />

      {/* Furnishing */}
      <div>
        <Label className="text-sm font-medium mb-2 block">
          {t('Furnishing', 'फर्निशिंग')}
        </Label>
        <div className="space-y-2">
          {FURNISHING_TYPES.map((type) => (
            <div key={type.value} className="flex items-center space-x-2">
              <Checkbox
                id={`furnishing-${type.value}`}
                checked={filters.furnishing?.includes(type.value) || false}
                onCheckedChange={(checked) => {
                  const current = filters.furnishing || [];
                  if (checked) {
                    updateFilter('furnishing', [...current, type.value]);
                  } else {
                    updateFilter(
                      'furnishing',
                      current.filter((f) => f !== type.value)
                    );
                  }
                }}
              />
              <label
                htmlFor={`furnishing-${type.value}`}
                className="text-sm cursor-pointer"
              >
                {language === 'en' ? type.label : type.labelHi}
              </label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* India-specific Filters */}
      <div>
        <Label className="text-sm font-medium mb-2 block">
          {t('Special Preferences', 'विशेष प्राथमिकताएं')}
        </Label>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="petFriendly"
              checked={filters.isPetFriendly || false}
              onCheckedChange={(checked) =>
                updateFilter('isPetFriendly', checked as boolean)
              }
            />
            <label htmlFor="petFriendly" className="text-sm cursor-pointer">
              🐾 {t('Pet Friendly', 'पेट फ्रेंडली')}
            </label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="bachelorFriendly"
              checked={filters.isBachelorFriendly || false}
              onCheckedChange={(checked) =>
                updateFilter('isBachelorFriendly', checked as boolean)
              }
            />
            <label htmlFor="bachelorFriendly" className="text-sm cursor-pointer">
              👤 {t('Bachelor Friendly', 'बैचलर फ्रेंडली')}
            </label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="vastuCompliant"
              checked={filters.isVastuCompliant || false}
              onCheckedChange={(checked) =>
                updateFilter('isVastuCompliant', checked as boolean)
              }
            />
            <label htmlFor="vastuCompliant" className="text-sm cursor-pointer">
              🕉️ {t('Vastu Compliant', 'वास्तु अनुरूप')}
            </label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="vegetarianOnly"
              checked={filters.vegetarianOnly || false}
              onCheckedChange={(checked) =>
                updateFilter('vegetarianOnly', checked as boolean)
              }
            />
            <label htmlFor="vegetarianOnly" className="text-sm cursor-pointer">
              🥬 {t('Vegetarian Only', 'केवल शाकाहारी')}
            </label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="nearMetro"
              checked={filters.nearMetro || false}
              onCheckedChange={(checked) =>
                updateFilter('nearMetro', checked as boolean)
              }
            />
            <label htmlFor="nearMetro" className="text-sm cursor-pointer">
              🚇 {t('Near Metro', 'मेट्रो के पास')}
            </label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="verified"
              checked={filters.isVerified || false}
              onCheckedChange={(checked) =>
                updateFilter('isVerified', checked as boolean)
              }
            />
            <label htmlFor="verified" className="text-sm cursor-pointer">
              ✓ {t('Verified Only', 'केवल सत्यापित')}
            </label>
          </div>
        </div>
      </div>

      {/* Reset Filters */}
      <Button variant="outline" className="w-full" onClick={resetFilters}>
        {t('Reset All Filters', 'सभी फ़िल्टर रीसेट करें')}
      </Button>
    </div>
  );

  return (
    <main className="min-h-screen">
      <Navbar />

      <div className="pt-20 pb-12">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#FF9933]/10 via-white to-[#138808]/10 dark:from-[#FF9933]/5 dark:via-background dark:to-[#138808]/5 border-b">
          <div className="container mx-auto px-4 py-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                {t('Find Your Perfect', 'अपना परफेक्ट')}{' '}
                <span className="text-gradient">{t('Property', 'प्रॉपर्टी खोजें')}</span>
              </h1>
              <p className="text-muted-foreground">
                {filteredProperties.length}{' '}
                {t('properties available', 'प्रॉपर्टी उपलब्ध')}
              </p>
            </motion.div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-6">
          {/* Search & Filter Bar */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder={t(
                  'Search by location, property name...',
                  'लोकेशन, प्रॉपर्टी नाम से खोजें...'
                )}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12"
              />
            </div>

            {/* Sort */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full md:w-[180px] h-12">
                <SelectValue placeholder={t('Sort by', 'क्रम से लगाएं')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">
                  {t('Newest First', 'नवीनतम पहले')}
                </SelectItem>
                <SelectItem value="price-low">
                  {t('Price: Low to High', 'कीमत: कम से ज्यादा')}
                </SelectItem>
                <SelectItem value="price-high">
                  {t('Price: High to Low', 'कीमत: ज्यादा से कम')}
                </SelectItem>
                <SelectItem value="popular">
                  {t('Most Popular', 'सबसे लोकप्रिय')}
                </SelectItem>
              </SelectContent>
            </Select>

            {/* View Toggle */}
            <div className="hidden md:flex border rounded-lg overflow-hidden">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="icon"
                className="rounded-none h-12 w-12"
                onClick={() => setViewMode('grid')}
              >
                <Grid3X3 className="w-5 h-5" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="icon"
                className="rounded-none h-12 w-12"
                onClick={() => setViewMode('list')}
              >
                <List className="w-5 h-5" />
              </Button>
            </div>

            {/* Filter Button (Mobile) */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="md:hidden h-12 relative">
                  <SlidersHorizontal className="w-5 h-5 mr-2" />
                  {t('Filters', 'फ़िल्टर')}
                  {activeFiltersCount > 0 && (
                    <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center">
                      {activeFiltersCount}
                    </Badge>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] overflow-y-auto">
                <SheetHeader>
                  <SheetTitle>{t('Filters', 'फ़िल्टर')}</SheetTitle>
                </SheetHeader>
                <div className="mt-6">
                  <FiltersContent />
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Active Filters */}
          {activeFiltersCount > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-wrap gap-2 mb-6"
            >
              {filters.city && (
                <Badge variant="secondary" className="gap-1">
                  <MapPin className="w-3 h-3" />
                  {CITIES.find((c) => c.value === filters.city)?.label}
                  <X
                    className="w-3 h-3 cursor-pointer"
                    onClick={() => updateFilter('city', undefined)}
                  />
                </Badge>
              )}
              {filters.propertyType?.map((type) => (
                <Badge key={type} variant="secondary" className="gap-1">
                  {PROPERTY_TYPES.find((t) => t.value === type)?.label}
                  <X
                    className="w-3 h-3 cursor-pointer"
                    onClick={() =>
                      updateFilter(
                        'propertyType',
                        filters.propertyType?.filter((t) => t !== type)
                      )
                    }
                  />
                </Badge>
              ))}
              <Button
                variant="ghost"
                size="sm"
                onClick={resetFilters}
                className="text-destructive"
              >
                {t('Clear all', 'सभी हटाएं')}
              </Button>
            </motion.div>
          )}

          <div className="flex gap-6">
            {/* Desktop Filters Sidebar */}
            <aside className="hidden md:block w-[280px] flex-shrink-0">
              <div className="sticky top-24 bg-card rounded-xl border p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">
                    {t('Filters', 'फ़िल्टर')}
                  </h3>
                  {activeFiltersCount > 0 && (
                    <Badge>{activeFiltersCount}</Badge>
                  )}
                </div>
                <FiltersContent />
              </div>
            </aside>

            {/* Properties Grid */}
            <div className="flex-1">
              {filteredProperties.length > 0 ? (
                <div
                  className={cn(
                    'grid gap-6',
                    viewMode === 'grid'
                      ? 'grid-cols-1 lg:grid-cols-2 xl:grid-cols-3'
                      : 'grid-cols-1'
                  )}
                >
                  {filteredProperties.map((property, index) => (
                    <PropertyCard
                      key={property.id}
                      property={property}
                      index={index}
                    />
                  ))}
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-20"
                >
                  <div className="text-6xl mb-4">🏠</div>
                  <h3 className="text-xl font-semibold mb-2">
                    {t('No properties found', 'कोई प्रॉपर्टी नहीं मिली')}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {t(
                      'Try adjusting your filters or search query',
                      'अपने फ़िल्टर या खोज क्वेरी को समायोजित करने का प्रयास करें'
                    )}
                  </p>
                  <Button onClick={resetFilters}>
                    {t('Reset Filters', 'फ़िल्टर रीसेट करें')}
                  </Button>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
