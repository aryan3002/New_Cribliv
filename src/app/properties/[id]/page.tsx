'use client';

import * as React from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Heart,
  Share2,
  MapPin,
  Bed,
  Bath,
  Maximize,
  Calendar,
  BadgeCheck,
  Train,
  Phone,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  X,
  Compass,
  Building2,
  Users,
  Sparkles,
  Home,
  Check,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { WhatsAppButton } from '@/components/layout/whatsapp-button';
import { PropertyCard } from '@/components/property/property-card';
import { getPropertyById, mockProperties } from '@/data/properties';
import { useFavoritesStore, useLanguageStore } from '@/store';
import {
  formatPrice,
  formatDate,
  SITE_CONFIG,
  AMENITIES,
  FACING_DIRECTIONS,
  FURNISHING_TYPES,
} from '@/lib/constants';
import { cn } from '@/lib/utils';
import { use } from 'react';

interface PropertyDetailPageProps {
  params: Promise<{ id: string }>;
}

export default function PropertyDetailPage({ params }: PropertyDetailPageProps) {
  const resolvedParams = use(params);
  const property = getPropertyById(resolvedParams.id);
  const { language } = useLanguageStore();
  const { addFavorite, removeFavorite, isFavorite } = useFavoritesStore();
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
  const [lightboxOpen, setLightboxOpen] = React.useState(false);

  const t = (en: string, hi: string) => (language === 'en' ? en : hi);

  if (!property) {
    notFound();
  }

  const isFav = isFavorite(property.id);

  const handleFavoriteClick = () => {
    if (isFav) {
      removeFavorite(property.id);
    } else {
      addFavorite(property.id);
    }
  };

  const handleWhatsAppClick = () => {
    const message = `Hi! I'm interested in the property: ${property.title} (${formatPrice(property.price)}/month) in ${property.locality}, ${property.city}. Property ID: ${property.id}`;
    window.open(
      `${SITE_CONFIG.whatsappLink}?text=${encodeURIComponent(message)}`,
      '_blank'
    );
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: property.title,
          text: `Check out this property: ${property.title} - ${formatPrice(property.price)}/month`,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  const similarProperties = mockProperties
    .filter(
      (p) =>
        p.id !== property.id &&
        (p.city === property.city || p.type === property.type)
    )
    .slice(0, 3);

  const getAmenityIcon = (amenity: string) => {
    const amenityData = AMENITIES.find((a) => a.value === amenity);
    return amenityData
      ? { label: language === 'en' ? amenityData.label : amenityData.labelHi }
      : { label: amenity };
  };

  return (
    <main className="min-h-screen">
      <Navbar />

      <div className="pt-20">
        {/* Breadcrumb */}
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">
              {t('Home', 'होम')}
            </Link>
            <span>/</span>
            <Link href="/properties" className="hover:text-foreground">
              {t('Properties', 'प्रॉपर्टी')}
            </Link>
            <span>/</span>
            <span className="text-foreground">{property.title}</span>
          </div>
        </div>

        {/* Back Button */}
        <div className="container mx-auto px-4 mb-4">
          <Link href="/properties">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              {t('Back to listings', 'लिस्टिंग पर वापस जाएं')}
            </Button>
          </Link>
        </div>

        {/* Image Gallery */}
        <div className="container mx-auto px-4 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Main Image */}
            <div className="md:col-span-3 relative aspect-[16/10] md:aspect-[16/9] rounded-2xl overflow-hidden group">
              <Image
                src={property.images[currentImageIndex]?.url || '/placeholder.jpg'}
                alt={property.images[currentImageIndex]?.alt || property.title}
                fill
                className="object-cover cursor-pointer"
                onClick={() => setLightboxOpen(true)}
                priority
              />

              {/* Image Navigation */}
              {property.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}

              {/* Verified Badge */}
              {property.isVerified && (
                <div className="absolute top-4 left-4">
                  <Badge className="verified-badge text-sm py-1 px-3">
                    <BadgeCheck className="w-4 h-4 mr-1" />
                    {t('CribLiv Verified', 'क्रिबलिव सत्यापित')}
                  </Badge>
                </div>
              )}

              {/* Action Buttons */}
              <div className="absolute top-4 right-4 flex gap-2">
                <Button
                  variant="secondary"
                  size="icon"
                  className={cn(
                    'rounded-full bg-white/90 backdrop-blur-sm',
                    isFav && 'text-red-500'
                  )}
                  onClick={handleFavoriteClick}
                >
                  <Heart className={cn('w-5 h-5', isFav && 'fill-current')} />
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  className="rounded-full bg-white/90 backdrop-blur-sm"
                  onClick={handleShare}
                >
                  <Share2 className="w-5 h-5" />
                </Button>
              </div>

              {/* Image Counter */}
              <div className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-black/50 text-white text-sm">
                {currentImageIndex + 1} / {property.images.length}
              </div>
            </div>

            {/* Thumbnail Grid */}
            <div className="hidden md:grid grid-cols-2 gap-2">
              {property.images.slice(0, 4).map((image, index) => (
                <div
                  key={image.id}
                  className={cn(
                    'relative aspect-square rounded-lg overflow-hidden cursor-pointer',
                    currentImageIndex === index && 'ring-2 ring-primary'
                  )}
                  onClick={() => setCurrentImageIndex(index)}
                >
                  <Image
                    src={image.url}
                    alt={image.alt}
                    fill
                    className="object-cover hover:scale-105 transition-transform"
                  />
                  {index === 3 && property.images.length > 4 && (
                    <div
                      className="absolute inset-0 bg-black/50 flex items-center justify-center text-white font-semibold"
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxOpen(true);
                      }}
                    >
                      +{property.images.length - 4} {t('more', 'और')}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Details */}
            <div className="lg:col-span-2 space-y-8">
              {/* Title & Basic Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex flex-wrap gap-2 mb-3">
                  <Badge variant="outline" className="text-sm">
                    {property.bhk}
                  </Badge>
                  <Badge variant="outline" className="text-sm capitalize">
                    {property.type.replace('-', ' ')}
                  </Badge>
                  <Badge variant="outline" className="text-sm capitalize">
                    {property.furnishing}
                  </Badge>
                </div>
                <h1 className="text-2xl md:text-3xl font-bold mb-2">
                  {property.title}
                </h1>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-5 h-5 text-[#FF9933]" />
                  <span>
                    {property.address}, {property.locality},{' '}
                    {property.city.charAt(0).toUpperCase() + property.city.slice(1)}{' '}
                    - {property.pincode}
                  </span>
                </div>
                {property.nearMetro && property.metroStation && (
                  <div className="flex items-center gap-2 text-[#138808] mt-2">
                    <Train className="w-5 h-5" />
                    <span>
                      {t('Near', 'निकट')} {property.metroStation}
                    </span>
                  </div>
                )}
              </motion.div>

              {/* Quick Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-4"
              >
                <Card>
                  <CardContent className="p-4 text-center">
                    <Maximize className="w-6 h-6 mx-auto mb-2 text-muted-foreground" />
                    <div className="font-semibold">{property.area} sq.ft</div>
                    <div className="text-xs text-muted-foreground">
                      {t('Super Built-up Area', 'सुपर बिल्ट-अप एरिया')}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <Building2 className="w-6 h-6 mx-auto mb-2 text-muted-foreground" />
                    <div className="font-semibold">
                      {property.floor} / {property.totalFloors}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {t('Floor', 'फ्लोर')}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <Compass className="w-6 h-6 mx-auto mb-2 text-muted-foreground" />
                    <div className="font-semibold capitalize">
                      {property.facing.replace('-', ' ')}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {t('Facing', 'दिशा')}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <Calendar className="w-6 h-6 mx-auto mb-2 text-muted-foreground" />
                    <div className="font-semibold">
                      {formatDate(property.availableFrom)}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {t('Available From', 'उपलब्ध')}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Tabs */}
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent">
                  <TabsTrigger
                    value="overview"
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                  >
                    {t('Overview', 'अवलोकन')}
                  </TabsTrigger>
                  <TabsTrigger
                    value="amenities"
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                  >
                    {t('Amenities', 'सुविधाएं')}
                  </TabsTrigger>
                  <TabsTrigger
                    value="location"
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                  >
                    {t('Location', 'स्थान')}
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>{t('About this property', 'इस प्रॉपर्टी के बारे में')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed">
                        {property.description}
                      </p>
                      <Separator className="my-6" />
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center gap-2">
                          {property.isPetFriendly ? (
                            <Check className="w-5 h-5 text-[#138808]" />
                          ) : (
                            <X className="w-5 h-5 text-destructive" />
                          )}
                          <span>{t('Pet Friendly', 'पेट फ्रेंडली')}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          {property.isBachelorFriendly ? (
                            <Check className="w-5 h-5 text-[#138808]" />
                          ) : (
                            <X className="w-5 h-5 text-destructive" />
                          )}
                          <span>{t('Bachelor Friendly', 'बैचलर फ्रेंडली')}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          {property.isVastuCompliant ? (
                            <Check className="w-5 h-5 text-[#138808]" />
                          ) : (
                            <X className="w-5 h-5 text-destructive" />
                          )}
                          <span>{t('Vastu Compliant', 'वास्तु अनुरूप')}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          {property.vegetarianOnly ? (
                            <Check className="w-5 h-5 text-[#138808]" />
                          ) : (
                            <X className="w-5 h-5 text-muted-foreground" />
                          )}
                          <span>{t('Vegetarian Only', 'केवल शाकाहारी')}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="amenities" className="mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>{t('Amenities', 'सुविधाएं')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {property.amenities.map((amenity) => {
                          const amenityInfo = getAmenityIcon(amenity);
                          return (
                            <div
                              key={amenity}
                              className="flex items-center gap-3 p-3 rounded-lg bg-muted/50"
                            >
                              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                <Check className="w-5 h-5 text-primary" />
                              </div>
                              <span className="text-sm">{amenityInfo.label}</span>
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="location" className="mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>{t('Location', 'स्थान')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="aspect-video rounded-lg bg-muted flex items-center justify-center mb-4">
                        <div className="text-center text-muted-foreground">
                          <MapPin className="w-12 h-12 mx-auto mb-2" />
                          <p>{t('Map integration coming soon', 'मैप जल्द आ रहा है')}</p>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <p>
                          <strong>{t('Address:', 'पता:')}</strong> {property.address}
                        </p>
                        <p>
                          <strong>{t('Locality:', 'इलाका:')}</strong> {property.locality}
                        </p>
                        <p>
                          <strong>{t('City:', 'शहर:')}</strong>{' '}
                          {property.city.charAt(0).toUpperCase() + property.city.slice(1)}
                        </p>
                        {property.landmark && (
                          <p>
                            <strong>{t('Landmark:', 'लैंडमार्क:')}</strong> {property.landmark}
                          </p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            {/* Right Column - Contact Card */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Price Card */}
                <Card className="border-2 border-primary/20">
                  <CardContent className="p-6">
                    <div className="text-center mb-6">
                      <div className="text-4xl font-bold text-gradient mb-1">
                        {formatPrice(property.price)}
                      </div>
                      <div className="text-muted-foreground">
                        {t('per month', 'प्रति माह')}
                      </div>
                    </div>

                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          {t('Security Deposit', 'सिक्योरिटी डिपॉजिट')}
                        </span>
                        <span className="font-semibold">
                          {formatPrice(property.deposit)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          {t('Brokerage', 'ब्रोकरेज')}
                        </span>
                        <span className="font-semibold text-[#138808]">
                          {t('ZERO', 'शून्य')}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Button
                        className="w-full bg-gradient-to-r from-[#FF9933] to-[#F97316] text-white"
                        size="lg"
                      >
                        <Calendar className="w-5 h-5 mr-2" />
                        {t('Schedule Visit', 'विज़िट शेड्यूल करें')}
                      </Button>
                      <Button
                        className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white"
                        size="lg"
                        onClick={handleWhatsAppClick}
                      >
                        <MessageCircle className="w-5 h-5 mr-2" />
                        {t('WhatsApp', 'व्हाट्सएप')}
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Owner Card */}
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <Avatar className="w-14 h-14">
                        <AvatarFallback className="bg-primary/10 text-primary text-lg">
                          {property.ownerName.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-semibold">{property.ownerName}</h4>
                        <p className="text-sm text-muted-foreground">
                          {t('Property Owner', 'प्रॉपर्टी मालिक')}
                        </p>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full" asChild>
                      <a href={`tel:+91${property.ownerPhone}`}>
                        <Phone className="w-4 h-4 mr-2" />
                        {t('Call Owner', 'मालिक को कॉल करें')}
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          {/* Similar Properties */}
          {similarProperties.length > 0 && (
            <div className="mt-16">
              <h2 className="text-2xl font-bold mb-6">
                {t('Similar Properties', 'समान प्रॉपर्टी')}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {similarProperties.map((prop, index) => (
                  <PropertyCard key={prop.id} property={prop} index={index} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Dialog */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-5xl p-0 bg-black border-none">
          <div className="relative aspect-[16/10]">
            <Image
              src={property.images[currentImageIndex]?.url || '/placeholder.jpg'}
              alt={property.images[currentImageIndex]?.alt || property.title}
              fill
              className="object-contain"
            />
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70"
            >
              <X className="w-6 h-6" />
            </button>
            {property.images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70"
                >
                  <ChevronLeft className="w-8 h-8" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70"
                >
                  <ChevronRight className="w-8 h-8" />
                </button>
              </>
            )}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {property.images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={cn(
                    'w-2 h-2 rounded-full transition-all',
                    currentImageIndex === index ? 'bg-white w-4' : 'bg-white/50'
                  )}
                />
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
