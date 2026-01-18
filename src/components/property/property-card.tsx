'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Heart,
  MapPin,
  Bed,
  Bath,
  Maximize,
  BadgeCheck,
  Train,
  Eye,
  Scale,
  MessageCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Property } from '@/types';
import { formatPrice, SITE_CONFIG } from '@/lib/constants';
import { useFavoritesStore, useComparisonStore, useLanguageStore } from '@/store';
import { cn } from '@/lib/utils';

interface PropertyCardProps {
  property: Property;
  index?: number;
}

export function PropertyCard({ property, index = 0 }: PropertyCardProps) {
  const { language } = useLanguageStore();
  const { addFavorite, removeFavorite, isFavorite } = useFavoritesStore();
  const { addToCompare, removeFromCompare, isInCompare, compareList } =
    useComparisonStore();
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
  const [isHovered, setIsHovered] = React.useState(false);

  const t = (en: string, hi: string) => (language === 'en' ? en : hi);

  const isFav = isFavorite(property.id);
  const inCompare = isInCompare(property.id);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isFav) {
      removeFavorite(property.id);
    } else {
      addFavorite(property.id);
    }
  };

  const handleCompareClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inCompare) {
      removeFromCompare(property.id);
    } else {
      addToCompare(property);
    }
  };

  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const message = `Hi! I'm interested in the property: ${property.title} (${formatPrice(property.price)}/month) in ${property.locality}, ${property.city}. Property ID: ${property.id}`;
    window.open(
      `${SITE_CONFIG.whatsappLink}?text=${encodeURIComponent(message)}`,
      '_blank'
    );
  };

  const getPropertyTypeLabel = () => {
    const types: Record<string, { en: string; hi: string }> = {
      apartment: { en: 'Apartment', hi: 'अपार्टमेंट' },
      'independent-house': { en: 'Independent House', hi: 'स्वतंत्र मकान' },
      villa: { en: 'Villa', hi: 'विला' },
      pg: { en: 'PG', hi: 'पीजी' },
      flat: { en: 'Flat', hi: 'फ्लैट' },
      studio: { en: 'Studio', hi: 'स्टूडियो' },
    };
    return t(types[property.type]?.en || property.type, types[property.type]?.hi || property.type);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/properties/${property.id}`}>
        <Card className="overflow-hidden card-hover cursor-pointer group">
          {/* Image Container */}
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={property.images[currentImageIndex]?.url || '/placeholder.jpg'}
              alt={property.images[currentImageIndex]?.alt || property.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />

            {/* Image Navigation Dots */}
            {property.images.length > 1 && (
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {property.images.slice(0, 5).map((_, imgIndex) => (
                  <button
                    key={imgIndex}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setCurrentImageIndex(imgIndex);
                    }}
                    className={cn(
                      'w-2 h-2 rounded-full transition-all',
                      currentImageIndex === imgIndex
                        ? 'bg-white w-4'
                        : 'bg-white/60 hover:bg-white/80'
                    )}
                  />
                ))}
              </div>
            )}

            {/* Top Badges */}
            <div className="absolute top-3 left-3 flex flex-wrap gap-2">
              {property.isVerified && (
                <Badge className="verified-badge">
                  <BadgeCheck className="w-3 h-3" />
                  {t('Verified', 'सत्यापित')}
                </Badge>
              )}
              {property.type === 'pg' && (
                <Badge variant="secondary" className="bg-purple-500 text-white">
                  PG
                </Badge>
              )}
            </div>

            {/* Action Buttons */}
            <div className="absolute top-3 right-3 flex flex-col gap-2">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="secondary"
                      size="icon"
                      className={cn(
                        'h-9 w-9 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white',
                        isFav && 'text-red-500'
                      )}
                      onClick={handleFavoriteClick}
                    >
                      <Heart
                        className={cn('w-4 h-4', isFav && 'fill-current')}
                      />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    {isFav
                      ? t('Remove from favorites', 'पसंदीदा से हटाएं')
                      : t('Add to favorites', 'पसंदीदा में जोड़ें')}
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>

              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="secondary"
                      size="icon"
                      className={cn(
                        'h-9 w-9 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white',
                        inCompare && 'text-primary'
                      )}
                      onClick={handleCompareClick}
                      disabled={!inCompare && compareList.length >= 3}
                    >
                      <Scale className="w-4 h-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    {inCompare
                      ? t('Remove from compare', 'तुलना से हटाएं')
                      : compareList.length >= 3
                      ? t('Max 3 properties', 'अधिकतम 3 प्रॉपर्टी')
                      : t('Add to compare', 'तुलना में जोड़ें')}
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>

            {/* Quick View on Hover */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 1 : 0 }}
              className="absolute inset-0 bg-black/20 flex items-center justify-center"
            >
              <Button variant="secondary" className="gap-2">
                <Eye className="w-4 h-4" />
                {t('Quick View', 'त्वरित दृश्य')}
              </Button>
            </motion.div>
          </div>

          {/* Content */}
          <CardContent className="p-4">
            {/* Price & Type */}
            <div className="flex items-start justify-between mb-2">
              <div>
                <div className="text-2xl font-bold text-gradient">
                  {formatPrice(property.price)}
                  <span className="text-sm font-normal text-muted-foreground">
                    /month
                  </span>
                </div>
                <div className="text-sm text-muted-foreground">
                  {t('Deposit:', 'डिपॉजिट:')} {formatPrice(property.deposit)}
                </div>
              </div>
              <Badge variant="outline" className="text-xs">
                {property.bhk}
              </Badge>
            </div>

            {/* Title */}
            <h3 className="font-semibold text-lg mb-2 line-clamp-1 group-hover:text-primary transition-colors">
              {property.title}
            </h3>

            {/* Location */}
            <div className="flex items-center gap-1 text-muted-foreground mb-3">
              <MapPin className="w-4 h-4 flex-shrink-0" />
              <span className="text-sm line-clamp-1">
                {property.locality}, {property.city.charAt(0).toUpperCase() + property.city.slice(1)}
              </span>
            </div>

            {/* Metro Proximity */}
            {property.nearMetro && property.metroStation && (
              <div className="flex items-center gap-1 text-[#138808] text-sm mb-3">
                <Train className="w-4 h-4" />
                <span>{t('Near', 'निकट')} {property.metroStation}</span>
              </div>
            )}

            {/* Features */}
            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
              <div className="flex items-center gap-1">
                <Bed className="w-4 h-4" />
                <span>{property.bhk}</span>
              </div>
              <div className="flex items-center gap-1">
                <Maximize className="w-4 h-4" />
                <span>{property.area} sq.ft</span>
              </div>
              <span className="capitalize">{property.furnishing}</span>
            </div>

            {/* Feature Badges */}
            <div className="flex flex-wrap gap-1 mb-4">
              {property.isPetFriendly && (
                <Badge variant="secondary" className="text-xs">
                  🐾 {t('Pet Friendly', 'पेट फ्रेंडली')}
                </Badge>
              )}
              {property.isBachelorFriendly && (
                <Badge variant="secondary" className="text-xs">
                  👤 {t('Bachelor Friendly', 'बैचलर फ्रेंडली')}
                </Badge>
              )}
              {property.isVastuCompliant && (
                <Badge variant="secondary" className="text-xs">
                  🕉️ {t('Vastu', 'वास्तु')}
                </Badge>
              )}
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-2">
              <Button className="flex-1" variant="outline">
                {t('View Details', 'विवरण देखें')}
              </Button>
              <Button
                className="bg-[#25D366] hover:bg-[#128C7E] text-white"
                size="icon"
                onClick={handleWhatsAppClick}
              >
                <MessageCircle className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
