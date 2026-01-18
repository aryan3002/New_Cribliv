'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Home,
  Heart,
  Building2,
  Settings,
  LogOut,
  Plus,
  Eye,
  MessageCircle,
  Calendar,
  ArrowUpRight,
  BadgeCheck,
  Bell,
  User,
  ChevronRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { WhatsAppButton } from '@/components/layout/whatsapp-button';
import { PropertyCard } from '@/components/property/property-card';
import { useAuthStore, useFavoritesStore, useLanguageStore } from '@/store';
import { mockProperties } from '@/data/properties';
import { formatPrice } from '@/lib/constants';
import Link from 'next/link';

export default function DashboardPage() {
  const router = useRouter();
  const { user, logout, isAuthenticated } = useAuthStore();
  const { favorites } = useFavoritesStore();
  const { language } = useLanguageStore();

  const t = (en: string, hi: string) => (language === 'en' ? en : hi);

  React.useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated || !user) {
    return null;
  }

  const favoriteProperties = mockProperties.filter((p) =>
    favorites.includes(p.id)
  );

  // Mock data for owner dashboard
  const ownerListings = user.userType === 'tenant' 
    ? [] 
    : mockProperties.slice(0, 2);

  const stats = [
    {
      label: t('Properties Viewed', 'देखी गई प्रॉपर्टी'),
      value: 24,
      icon: Eye,
      trend: '+12%',
    },
    {
      label: t('Saved Properties', 'सेव की गई प्रॉपर्टी'),
      value: favorites.length,
      icon: Heart,
      trend: '+5%',
    },
    {
      label: t('Inquiries Made', 'की गई पूछताछ'),
      value: 8,
      icon: MessageCircle,
      trend: '+3%',
    },
    {
      label: t('Visits Scheduled', 'शेड्यूल की गई विज़िट'),
      value: 2,
      icon: Calendar,
      trend: '0%',
    },
  ];

  const ownerStats = [
    {
      label: t('Active Listings', 'सक्रिय लिस्टिंग'),
      value: 2,
      icon: Building2,
    },
    {
      label: t('Total Views', 'कुल व्यूज'),
      value: 458,
      icon: Eye,
    },
    {
      label: t('Inquiries', 'पूछताछ'),
      value: 23,
      icon: MessageCircle,
    },
    {
      label: t('Visits', 'विज़िट'),
      value: 7,
      icon: Calendar,
    },
  ];

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-20 pb-12">
        <div className="container mx-auto px-4">
          {/* Welcome Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-8"
          >
            <div className="flex items-center gap-4">
              <Avatar className="w-16 h-16">
                <AvatarFallback className="bg-gradient-to-r from-[#FF9933] to-[#138808] text-white text-2xl">
                  {user.name ? user.name.charAt(0) : user.phone.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-2xl font-bold">
                  {t('Welcome back', 'वापसी पर स्वागत है')}
                  {user.name && `, ${user.name}`}!
                </h1>
                <p className="text-muted-foreground">
                  +91 {user.phone} •{' '}
                  <Badge variant="outline" className="ml-1 capitalize">
                    {user.userType}
                  </Badge>
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              {(user.userType === 'owner' || user.userType === 'both') && (
                <Button asChild className="bg-gradient-to-r from-[#FF9933] to-[#F97316] text-white">
                  <Link href="/list-property">
                    <Plus className="w-4 h-4 mr-2" />
                    {t('List Property', 'प्रॉपर्टी लिस्ट करें')}
                  </Link>
                </Button>
              )}
              <Button variant="outline" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                {t('Logout', 'लॉग आउट')}
              </Button>
            </div>
          </motion.div>

          {/* Quick Actions for incomplete profile */}
          {!user.profileCompleted && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-8"
            >
              <Card className="border-[#FF9933] bg-[#FF9933]/5">
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#FF9933]/20 flex items-center justify-center">
                      <User className="w-5 h-5 text-[#FF9933]" />
                    </div>
                    <div>
                      <h4 className="font-semibold">
                        {t('Complete your profile', 'अपना प्रोफ़ाइल पूरा करें')}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {t('Get verified and unlock all features', 'सत्यापित हों और सभी सुविधाएं अनलॉक करें')}
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    {t('Complete Now', 'अभी पूरा करें')}
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Dashboard Tabs */}
          <Tabs defaultValue={user.userType === 'owner' ? 'listings' : 'overview'} className="space-y-6">
            <TabsList>
              {(user.userType === 'tenant' || user.userType === 'both') && (
                <TabsTrigger value="overview">
                  {t('Overview', 'अवलोकन')}
                </TabsTrigger>
              )}
              <TabsTrigger value="favorites">
                {t('Saved', 'सेव किए गए')} ({favorites.length})
              </TabsTrigger>
              {(user.userType === 'owner' || user.userType === 'both') && (
                <TabsTrigger value="listings">
                  {t('My Listings', 'मेरी लिस्टिंग')}
                </TabsTrigger>
              )}
              <TabsTrigger value="settings">
                {t('Settings', 'सेटिंग्स')}
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            {(user.userType === 'tenant' || user.userType === 'both') && (
              <TabsContent value="overview" className="space-y-6">
                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {stats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 * index }}
                    >
                      <Card>
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-2">
                            <stat.icon className="w-5 h-5 text-muted-foreground" />
                            <span className="text-xs text-[#138808]">{stat.trend}</span>
                          </div>
                          <div className="text-2xl font-bold">{stat.value}</div>
                          <div className="text-xs text-muted-foreground">{stat.label}</div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                {/* Recent Activity */}
                <Card>
                  <CardHeader>
                    <CardTitle>{t('Recent Activity', 'हाल की गतिविधि')}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <Eye className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">
                            {t('Viewed', 'देखा')} "Spacious 2BHK in Bandra West"
                          </p>
                          <p className="text-sm text-muted-foreground">2 {t('hours ago', 'घंटे पहले')}</p>
                        </div>
                        <Button variant="ghost" size="sm" asChild>
                          <Link href="/properties/1">
                            <ArrowUpRight className="w-4 h-4" />
                          </Link>
                        </Button>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center">
                          <Heart className="w-5 h-5 text-red-500" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">
                            {t('Saved', 'सेव किया')} "Modern 3BHK Villa in Whitefield"
                          </p>
                          <p className="text-sm text-muted-foreground">5 {t('hours ago', 'घंटे पहले')}</p>
                        </div>
                        <Button variant="ghost" size="sm" asChild>
                          <Link href="/properties/2">
                            <ArrowUpRight className="w-4 h-4" />
                          </Link>
                        </Button>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-[#25D366]/10 flex items-center justify-center">
                          <MessageCircle className="w-5 h-5 text-[#25D366]" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">
                            {t('Inquired about', 'पूछताछ की')} "Cozy 1BHK in Koramangala"
                          </p>
                          <p className="text-sm text-muted-foreground">1 {t('day ago', 'दिन पहले')}</p>
                        </div>
                        <Button variant="ghost" size="sm" asChild>
                          <Link href="/properties/3">
                            <ArrowUpRight className="w-4 h-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Recommended Properties */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold">
                      {t('Recommended for You', 'आपके लिए सुझाव')}
                    </h3>
                    <Button variant="ghost" size="sm" asChild>
                      <Link href="/properties">
                        {t('View All', 'सभी देखें')}
                        <ArrowUpRight className="w-4 h-4 ml-1" />
                      </Link>
                    </Button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {mockProperties.slice(0, 3).map((property, index) => (
                      <PropertyCard key={property.id} property={property} index={index} />
                    ))}
                  </div>
                </div>
              </TabsContent>
            )}

            {/* Favorites Tab */}
            <TabsContent value="favorites" className="space-y-6">
              {favoriteProperties.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {favoriteProperties.map((property, index) => (
                    <PropertyCard key={property.id} property={property} index={index} />
                  ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="p-12 text-center">
                    <Heart className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                    <h3 className="text-xl font-semibold mb-2">
                      {t('No saved properties yet', 'अभी तक कोई प्रॉपर्टी सेव नहीं की गई')}
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {t(
                        'Start exploring and save properties you like!',
                        'एक्सप्लोर करना शुरू करें और पसंदीदा प्रॉपर्टी सेव करें!'
                      )}
                    </p>
                    <Button asChild>
                      <Link href="/properties">
                        {t('Browse Properties', 'प्रॉपर्टी ब्राउज़ करें')}
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            {/* Listings Tab (Owner) */}
            {(user.userType === 'owner' || user.userType === 'both') && (
              <TabsContent value="listings" className="space-y-6">
                {/* Owner Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {ownerStats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 * index }}
                    >
                      <Card>
                        <CardContent className="p-4">
                          <stat.icon className="w-5 h-5 text-muted-foreground mb-2" />
                          <div className="text-2xl font-bold">{stat.value}</div>
                          <div className="text-xs text-muted-foreground">{stat.label}</div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                {/* Add New Listing CTA */}
                <Card className="border-dashed border-2">
                  <CardContent className="p-6 text-center">
                    <Plus className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                    <h3 className="text-lg font-semibold mb-2">
                      {t('Add New Property', 'नई प्रॉपर्टी जोड़ें')}
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {t(
                        'List your property for free and find verified tenants',
                        'अपनी प्रॉपर्टी मुफ्त में लिस्ट करें और सत्यापित किरायेदार खोजें'
                      )}
                    </p>
                    <Button asChild className="bg-gradient-to-r from-[#FF9933] to-[#F97316] text-white">
                      <Link href="/list-property">
                        <Plus className="w-4 h-4 mr-2" />
                        {t('List Property', 'प्रॉपर्टी लिस्ट करें')}
                      </Link>
                    </Button>
                  </CardContent>
                </Card>

                {/* My Listings */}
                {ownerListings.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold mb-4">
                      {t('Your Listings', 'आपकी लिस्टिंग')}
                    </h3>
                    <div className="space-y-4">
                      {ownerListings.map((property) => (
                        <Card key={property.id}>
                          <CardContent className="p-4">
                            <div className="flex gap-4">
                              <div className="w-32 h-24 rounded-lg overflow-hidden bg-muted">
                                <img
                                  src={property.images[0]?.url}
                                  alt={property.title}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="flex-1">
                                <div className="flex items-start justify-between">
                                  <div>
                                    <h4 className="font-semibold">{property.title}</h4>
                                    <p className="text-sm text-muted-foreground">
                                      {property.locality}, {property.city}
                                    </p>
                                  </div>
                                  <Badge variant={property.isVerified ? 'default' : 'outline'}>
                                    {property.isVerified ? (
                                      <>
                                        <BadgeCheck className="w-3 h-3 mr-1" />
                                        {t('Verified', 'सत्यापित')}
                                      </>
                                    ) : (
                                      t('Pending', 'पेंडिंग')
                                    )}
                                  </Badge>
                                </div>
                                <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                                  <span className="flex items-center gap-1">
                                    <Eye className="w-4 h-4" />
                                    {property.views}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Heart className="w-4 h-4" />
                                    {property.favorites}
                                  </span>
                                  <span className="font-semibold text-foreground">
                                    {formatPrice(property.price)}/mo
                                  </span>
                                </div>
                              </div>
                              <div className="flex flex-col gap-2">
                                <Button variant="outline" size="sm" asChild>
                                  <Link href={`/properties/${property.id}`}>
                                    {t('View', 'देखें')}
                                  </Link>
                                </Button>
                                <Button variant="ghost" size="sm">
                                  {t('Edit', 'संपादित करें')}
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}
              </TabsContent>
            )}

            {/* Settings Tab */}
            <TabsContent value="settings" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>{t('Account Settings', 'अकाउंट सेटिंग्स')}</CardTitle>
                  <CardDescription>
                    {t('Manage your account preferences', 'अपनी अकाउंट प्राथमिकताएं प्रबंधित करें')}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-lg bg-muted">
                    <div className="flex items-center gap-3">
                      <User className="w-5 h-5" />
                      <div>
                        <p className="font-medium">{t('Profile Information', 'प्रोफ़ाइल जानकारी')}</p>
                        <p className="text-sm text-muted-foreground">
                          {t('Update your personal details', 'अपनी व्यक्तिगत जानकारी अपडेट करें')}
                        </p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      {t('Edit', 'संपादित करें')}
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-lg bg-muted">
                    <div className="flex items-center gap-3">
                      <Bell className="w-5 h-5" />
                      <div>
                        <p className="font-medium">{t('Notifications', 'सूचनाएं')}</p>
                        <p className="text-sm text-muted-foreground">
                          {t('Manage notification preferences', 'सूचना प्राथमिकताएं प्रबंधित करें')}
                        </p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      {t('Configure', 'कॉन्फ़िगर करें')}
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-lg bg-muted">
                    <div className="flex items-center gap-3">
                      <Settings className="w-5 h-5" />
                      <div>
                        <p className="font-medium">{t('Account Type', 'अकाउंट प्रकार')}</p>
                        <p className="text-sm text-muted-foreground capitalize">
                          {t('Currently:', 'वर्तमान में:')} {user.userType}
                        </p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      {t('Change', 'बदलें')}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Danger Zone */}
              <Card className="border-destructive">
                <CardHeader>
                  <CardTitle className="text-destructive">
                    {t('Danger Zone', 'डेंजर ज़ोन')}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{t('Delete Account', 'अकाउंट डिलीट करें')}</p>
                      <p className="text-sm text-muted-foreground">
                        {t(
                          'Permanently delete your account and all data',
                          'अपना अकाउंट और सारा डेटा स्थायी रूप से डिलीट करें'
                        )}
                      </p>
                    </div>
                    <Button variant="destructive" size="sm">
                      {t('Delete', 'डिलीट करें')}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
