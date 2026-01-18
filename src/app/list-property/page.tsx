'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Home,
  MapPin,
  IndianRupee,
  Sparkles,
  Camera,
  User,
  Upload,
  X,
  Plus,
  BadgeCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Navbar } from '@/components/layout/navbar';
import { useAuthStore, useLanguageStore } from '@/store';
import {
  CITIES,
  PROPERTY_TYPES,
  BHK_TYPES,
  FURNISHING_TYPES,
  FACING_DIRECTIONS,
  AMENITIES,
} from '@/lib/constants';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';

type FormData = {
  // Step 1: Property Basics
  type: string;
  bhk: string;
  furnishing: string;
  area: string;
  floor: string;
  totalFloors: string;
  facing: string;
  title: string;
  description: string;
  // Step 2: Location
  address: string;
  locality: string;
  city: string;
  state: string;
  pincode: string;
  landmark: string;
  nearMetro: boolean;
  metroStation: string;
  // Step 3: Rent Details
  price: string;
  deposit: string;
  availableFrom: string;
  // Step 4: Amenities & Preferences
  amenities: string[];
  isPetFriendly: boolean;
  isBachelorFriendly: boolean;
  isVastuCompliant: boolean;
  vegetarianOnly: boolean;
  // Step 5: Photos
  images: File[];
  // Step 6: Owner Details
  ownerName: string;
  ownerPhone: string;
  ownerEmail: string;
};

const STEPS = [
  { id: 1, title: 'Property Basics', titleHi: 'प्रॉपर्टी बेसिक्स', icon: Home },
  { id: 2, title: 'Location', titleHi: 'स्थान', icon: MapPin },
  { id: 3, title: 'Rent Details', titleHi: 'किराया विवरण', icon: IndianRupee },
  { id: 4, title: 'Amenities', titleHi: 'सुविधाएं', icon: Sparkles },
  { id: 5, title: 'Photos', titleHi: 'फोटो', icon: Camera },
  { id: 6, title: 'Owner Details', titleHi: 'मालिक विवरण', icon: User },
];

export default function ListPropertyPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();
  const { language } = useLanguageStore();
  const [currentStep, setCurrentStep] = React.useState(1);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [imagePreviews, setImagePreviews] = React.useState<string[]>([]);

  const [formData, setFormData] = React.useState<FormData>({
    type: '',
    bhk: '',
    furnishing: '',
    area: '',
    floor: '',
    totalFloors: '',
    facing: '',
    title: '',
    description: '',
    address: '',
    locality: '',
    city: '',
    state: '',
    pincode: '',
    landmark: '',
    nearMetro: false,
    metroStation: '',
    price: '',
    deposit: '',
    availableFrom: '',
    amenities: [],
    isPetFriendly: false,
    isBachelorFriendly: false,
    isVastuCompliant: false,
    vegetarianOnly: false,
    images: [],
    ownerName: user?.name || '',
    ownerPhone: user?.phone || '',
    ownerEmail: user?.email || '',
  });

  const t = (en: string, hi: string) => (language === 'en' ? en : hi);

  React.useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    } else if (user?.userType === 'tenant') {
      toast.error(t('Please update your account type to list properties', 'प्रॉपर्टी लिस्ट करने के लिए अपना अकाउंट टाइप अपडेट करें'));
      router.push('/dashboard');
    }
  }, [isAuthenticated, user, router, t]);

  const updateFormData = (field: keyof FormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newFiles = Array.from(files);
    const totalImages = formData.images.length + newFiles.length;

    if (totalImages > 10) {
      toast.error(t('Maximum 10 images allowed', 'अधिकतम 10 फोटो अनुमत हैं'));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, ...newFiles],
    }));

    // Create previews
    newFiles.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreviews((prev) => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        if (!formData.type || !formData.bhk || !formData.furnishing || !formData.area || !formData.title) {
          toast.error(t('Please fill all required fields', 'कृपया सभी आवश्यक फ़ील्ड भरें'));
          return false;
        }
        break;
      case 2:
        if (!formData.address || !formData.locality || !formData.city || !formData.pincode) {
          toast.error(t('Please fill all location details', 'कृपया सभी स्थान विवरण भरें'));
          return false;
        }
        break;
      case 3:
        if (!formData.price || !formData.deposit || !formData.availableFrom) {
          toast.error(t('Please fill all rent details', 'कृपया सभी किराया विवरण भरें'));
          return false;
        }
        break;
      case 4:
        if (formData.amenities.length === 0) {
          toast.error(t('Please select at least one amenity', 'कृपया कम से कम एक सुविधा चुनें'));
          return false;
        }
        break;
      case 5:
        if (formData.images.length === 0) {
          toast.error(t('Please upload at least one image', 'कृपया कम से कम एक फोटो अपलोड करें'));
          return false;
        }
        break;
      case 6:
        if (!formData.ownerName || !formData.ownerPhone) {
          toast.error(t('Please fill owner details', 'कृपया मालिक विवरण भरें'));
          return false;
        }
        break;
    }
    return true;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, 6));
    }
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    if (!validateStep(6)) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    toast.success(t('Property listed successfully!', 'प्रॉपर्टी सफलतापूर्वक लिस्ट की गई!'));
    router.push('/dashboard');
  };

  const containerVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
    exit: { opacity: 0, x: -50, transition: { duration: 0.3 } },
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-20 pb-12">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-8"
          >
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.back()}
              className="mb-4 gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              {t('Back', 'वापस')}
            </Button>
            <h1 className="text-3xl font-bold mb-2">
              {t('List Your Property', 'अपनी प्रॉपर्टी लिस्ट करें')}
            </h1>
            <p className="text-muted-foreground">
              {t(
                'Fill in the details below to list your property for FREE',
                'अपनी प्रॉपर्टी मुफ्त में लिस्ट करने के लिए नीचे दिए गए विवरण भरें'
              )}
            </p>
          </motion.div>

          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex items-center justify-between relative">
              {/* Progress Line */}
              <div className="absolute top-5 left-0 right-0 h-0.5 bg-muted -z-10" />
              <div
                className="absolute top-5 left-0 h-0.5 bg-gradient-to-r from-[#FF9933] to-[#138808] transition-all duration-300 -z-10"
                style={{ width: `${((currentStep - 1) / 5) * 100}%` }}
              />

              {STEPS.map((step) => (
                <div
                  key={step.id}
                  className={cn(
                    'flex flex-col items-center cursor-pointer transition-all',
                    currentStep >= step.id && 'scale-105'
                  )}
                  onClick={() => step.id < currentStep && setCurrentStep(step.id)}
                >
                  <div
                    className={cn(
                      'w-10 h-10 rounded-full flex items-center justify-center transition-all',
                      currentStep > step.id
                        ? 'bg-[#138808] text-white'
                        : currentStep === step.id
                          ? 'bg-gradient-to-r from-[#FF9933] to-[#F97316] text-white'
                          : 'bg-muted text-muted-foreground'
                    )}
                  >
                    {currentStep > step.id ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      <step.icon className="w-5 h-5" />
                    )}
                  </div>
                  <span
                    className={cn(
                      'text-xs mt-2 hidden md:block',
                      currentStep >= step.id ? 'text-foreground' : 'text-muted-foreground'
                    )}
                  >
                    {language === 'en' ? step.title : step.titleHi}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Form Steps */}
          <Card>
            <CardHeader>
              <CardTitle>
                {t(`Step ${currentStep}: `, `चरण ${currentStep}: `)}
                {language === 'en'
                  ? STEPS[currentStep - 1].title
                  : STEPS[currentStep - 1].titleHi}
              </CardTitle>
              <CardDescription>
                {currentStep === 1 && t('Tell us about your property', 'अपनी प्रॉपर्टी के बारे में बताएं')}
                {currentStep === 2 && t('Where is your property located?', 'आपकी प्रॉपर्टी कहाँ स्थित है?')}
                {currentStep === 3 && t('Set your rent and deposit', 'अपना किराया और डिपॉजिट सेट करें')}
                {currentStep === 4 && t('What amenities does your property have?', 'आपकी प्रॉपर्टी में क्या सुविधाएं हैं?')}
                {currentStep === 5 && t('Upload photos of your property', 'अपनी प्रॉपर्टी की फोटो अपलोड करें')}
                {currentStep === 6 && t('Your contact information', 'आपकी संपर्क जानकारी')}
              </CardDescription>
            </CardHeader>

            <CardContent>
              <AnimatePresence mode="wait">
                {/* Step 1: Property Basics */}
                {currentStep === 1 && (
                  <motion.div
                    key="step1"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>{t('Property Type', 'प्रॉपर्टी प्रकार')} *</Label>
                        <Select
                          value={formData.type}
                          onValueChange={(value) => updateFormData('type', value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder={t('Select type', 'प्रकार चुनें')} />
                          </SelectTrigger>
                          <SelectContent>
                            {PROPERTY_TYPES.map((type) => (
                              <SelectItem key={type.value} value={type.value}>
                                {language === 'en' ? type.label : type.labelHi}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>{t('BHK Type', 'BHK प्रकार')} *</Label>
                        <Select
                          value={formData.bhk}
                          onValueChange={(value) => updateFormData('bhk', value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder={t('Select BHK', 'BHK चुनें')} />
                          </SelectTrigger>
                          <SelectContent>
                            {BHK_TYPES.map((bhk) => (
                              <SelectItem key={bhk.value} value={bhk.value}>
                                {bhk.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>{t('Furnishing', 'फर्निशिंग')} *</Label>
                        <Select
                          value={formData.furnishing}
                          onValueChange={(value) => updateFormData('furnishing', value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder={t('Select furnishing', 'फर्निशिंग चुनें')} />
                          </SelectTrigger>
                          <SelectContent>
                            {FURNISHING_TYPES.map((f) => (
                              <SelectItem key={f.value} value={f.value}>
                                {language === 'en' ? f.label : f.labelHi}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>{t('Built-up Area (sq.ft)', 'बिल्ट-अप एरिया (sq.ft)')} *</Label>
                        <Input
                          type="number"
                          placeholder="1000"
                          value={formData.area}
                          onChange={(e) => updateFormData('area', e.target.value)}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>{t('Floor Number', 'फ्लोर नंबर')}</Label>
                        <Input
                          type="number"
                          placeholder="3"
                          value={formData.floor}
                          onChange={(e) => updateFormData('floor', e.target.value)}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>{t('Total Floors', 'कुल फ्लोर')}</Label>
                        <Input
                          type="number"
                          placeholder="10"
                          value={formData.totalFloors}
                          onChange={(e) => updateFormData('totalFloors', e.target.value)}
                        />
                      </div>

                      <div className="space-y-2 md:col-span-2">
                        <Label>{t('Facing', 'दिशा')}</Label>
                        <RadioGroup
                          value={formData.facing}
                          onValueChange={(value: string) => updateFormData('facing', value)}
                          className="flex flex-wrap gap-4"
                        >
                          {FACING_DIRECTIONS.map((dir) => (
                            <div key={dir.value} className="flex items-center space-x-2">
                              <RadioGroupItem value={dir.value} id={dir.value} />
                              <Label htmlFor={dir.value} className="cursor-pointer">
                                {language === 'en' ? dir.label : dir.labelHi}
                              </Label>
                            </div>
                          ))}
                        </RadioGroup>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>{t('Property Title', 'प्रॉपर्टी टाइटल')} *</Label>
                      <Input
                        placeholder={t(
                          'e.g., Spacious 2BHK in Bandra West',
                          'जैसे, बांद्रा वेस्ट में विशाल 2BHK'
                        )}
                        value={formData.title}
                        onChange={(e) => updateFormData('title', e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>{t('Description', 'विवरण')}</Label>
                      <Textarea
                        placeholder={t(
                          'Describe your property in detail...',
                          'अपनी प्रॉपर्टी का विस्तार से वर्णन करें...'
                        )}
                        rows={4}
                        value={formData.description}
                        onChange={(e) => updateFormData('description', e.target.value)}
                      />
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Location */}
                {currentStep === 2 && (
                  <motion.div
                    key="step2"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="space-y-6"
                  >
                    <div className="space-y-2">
                      <Label>{t('Full Address', 'पूरा पता')} *</Label>
                      <Textarea
                        placeholder={t(
                          'Flat No., Building Name, Street...',
                          'फ्लैट नंबर, बिल्डिंग नाम, स्ट्रीट...'
                        )}
                        rows={2}
                        value={formData.address}
                        onChange={(e) => updateFormData('address', e.target.value)}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>{t('Locality', 'इलाका')} *</Label>
                        <Input
                          placeholder={t('e.g., Bandra West', 'जैसे, बांद्रा वेस्ट')}
                          value={formData.locality}
                          onChange={(e) => updateFormData('locality', e.target.value)}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>{t('City', 'शहर')} *</Label>
                        <Select
                          value={formData.city}
                          onValueChange={(value) => updateFormData('city', value)}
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

                      <div className="space-y-2">
                        <Label>{t('State', 'राज्य')}</Label>
                        <Input
                          placeholder={t('e.g., Maharashtra', 'जैसे, महाराष्ट्र')}
                          value={formData.state}
                          onChange={(e) => updateFormData('state', e.target.value)}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>{t('Pincode', 'पिनकोड')} *</Label>
                        <Input
                          placeholder="400050"
                          value={formData.pincode}
                          onChange={(e) =>
                            updateFormData('pincode', e.target.value.replace(/\D/g, '').slice(0, 6))
                          }
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>{t('Landmark', 'लैंडमार्क')}</Label>
                      <Input
                        placeholder={t('e.g., Near City Mall', 'जैसे, सिटी मॉल के पास')}
                        value={formData.landmark}
                        onChange={(e) => updateFormData('landmark', e.target.value)}
                      />
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="nearMetro"
                          checked={formData.nearMetro}
                          onCheckedChange={(checked) =>
                            updateFormData('nearMetro', checked as boolean)
                          }
                        />
                        <Label htmlFor="nearMetro" className="cursor-pointer">
                          {t('Near Metro Station', 'मेट्रो स्टेशन के पास')}
                        </Label>
                      </div>

                      {formData.nearMetro && (
                        <div className="space-y-2 ml-6">
                          <Label>{t('Metro Station Name', 'मेट्रो स्टेशन का नाम')}</Label>
                          <Input
                            placeholder={t('e.g., Bandra Metro', 'जैसे, बांद्रा मेट्रो')}
                            value={formData.metroStation}
                            onChange={(e) => updateFormData('metroStation', e.target.value)}
                          />
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Rent Details */}
                {currentStep === 3 && (
                  <motion.div
                    key="step3"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>{t('Monthly Rent (₹)', 'मासिक किराया (₹)')} *</Label>
                        <div className="relative">
                          <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input
                            type="number"
                            placeholder="25000"
                            className="pl-9"
                            value={formData.price}
                            onChange={(e) => updateFormData('price', e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label>{t('Security Deposit (₹)', 'सिक्योरिटी डिपॉजिट (₹)')} *</Label>
                        <div className="relative">
                          <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input
                            type="number"
                            placeholder="50000"
                            className="pl-9"
                            value={formData.deposit}
                            onChange={(e) => updateFormData('deposit', e.target.value)}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>{t('Available From', 'कब से उपलब्ध')} *</Label>
                      <Input
                        type="date"
                        value={formData.availableFrom}
                        onChange={(e) => updateFormData('availableFrom', e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>

                    <Card className="bg-[#138808]/5 border-[#138808]/20">
                      <CardContent className="p-4 flex items-center gap-4">
                        <BadgeCheck className="w-10 h-10 text-[#138808]" />
                        <div>
                          <h4 className="font-semibold text-[#138808]">
                            {t('Zero Brokerage', 'शून्य ब्रोकरेज')}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {t(
                              'Your property will be listed for free with zero brokerage for tenants',
                              'आपकी प्रॉपर्टी किरायेदारों के लिए शून्य ब्रोकरेज के साथ मुफ्त में लिस्ट होगी'
                            )}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}

                {/* Step 4: Amenities */}
                {currentStep === 4 && (
                  <motion.div
                    key="step4"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="space-y-6"
                  >
                    <div className="space-y-4">
                      <Label>{t('Select Amenities', 'सुविधाएं चुनें')} *</Label>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {AMENITIES.map((amenity) => (
                          <div
                            key={amenity.value}
                            className={cn(
                              'flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-all',
                              formData.amenities.includes(amenity.value)
                                ? 'border-primary bg-primary/5'
                                : 'border-border hover:border-primary/50'
                            )}
                            onClick={() => {
                              if (formData.amenities.includes(amenity.value)) {
                                updateFormData(
                                  'amenities',
                                  formData.amenities.filter((a) => a !== amenity.value)
                                );
                              } else {
                                updateFormData('amenities', [...formData.amenities, amenity.value]);
                              }
                            }}
                          >
                            <Checkbox
                              checked={formData.amenities.includes(amenity.value)}
                              onCheckedChange={() => {}}
                            />
                            <span className="text-sm">
                              {language === 'en' ? amenity.label : amenity.labelHi}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <Label>{t('Tenant Preferences', 'किरायेदार प्राथमिकताएं')}</Label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div
                          className={cn(
                            'flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-all',
                            formData.isPetFriendly
                              ? 'border-primary bg-primary/5'
                              : 'border-border'
                          )}
                          onClick={() => updateFormData('isPetFriendly', !formData.isPetFriendly)}
                        >
                          <Checkbox checked={formData.isPetFriendly} />
                          <div>
                            <p className="font-medium">{t('Pet Friendly', 'पेट फ्रेंडली')}</p>
                            <p className="text-xs text-muted-foreground">
                              {t('Pets are allowed', 'पालतू जानवरों की अनुमति है')}
                            </p>
                          </div>
                        </div>

                        <div
                          className={cn(
                            'flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-all',
                            formData.isBachelorFriendly
                              ? 'border-primary bg-primary/5'
                              : 'border-border'
                          )}
                          onClick={() =>
                            updateFormData('isBachelorFriendly', !formData.isBachelorFriendly)
                          }
                        >
                          <Checkbox checked={formData.isBachelorFriendly} />
                          <div>
                            <p className="font-medium">{t('Bachelor Friendly', 'बैचलर फ्रेंडली')}</p>
                            <p className="text-xs text-muted-foreground">
                              {t('Bachelors are welcome', 'बैचलर्स का स्वागत है')}
                            </p>
                          </div>
                        </div>

                        <div
                          className={cn(
                            'flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-all',
                            formData.isVastuCompliant
                              ? 'border-primary bg-primary/5'
                              : 'border-border'
                          )}
                          onClick={() =>
                            updateFormData('isVastuCompliant', !formData.isVastuCompliant)
                          }
                        >
                          <Checkbox checked={formData.isVastuCompliant} />
                          <div>
                            <p className="font-medium">{t('Vastu Compliant', 'वास्तु अनुरूप')}</p>
                            <p className="text-xs text-muted-foreground">
                              {t('As per Vastu Shastra', 'वास्तु शास्त्र के अनुसार')}
                            </p>
                          </div>
                        </div>

                        <div
                          className={cn(
                            'flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-all',
                            formData.vegetarianOnly
                              ? 'border-primary bg-primary/5'
                              : 'border-border'
                          )}
                          onClick={() => updateFormData('vegetarianOnly', !formData.vegetarianOnly)}
                        >
                          <Checkbox checked={formData.vegetarianOnly} />
                          <div>
                            <p className="font-medium">{t('Vegetarian Only', 'केवल शाकाहारी')}</p>
                            <p className="text-xs text-muted-foreground">
                              {t('Non-veg cooking not allowed', 'नॉन-वेज खाना बनाने की अनुमति नहीं')}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 5: Photos */}
                {currentStep === 5 && (
                  <motion.div
                    key="step5"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="space-y-6"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <Label>{t('Property Photos', 'प्रॉपर्टी फोटो')} *</Label>
                        <span className="text-sm text-muted-foreground">
                          {formData.images.length}/10 {t('images', 'फोटो')}
                        </span>
                      </div>

                      {/* Upload Area */}
                      <label
                        className={cn(
                          'flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-lg cursor-pointer transition-all hover:border-primary',
                          formData.images.length >= 10 && 'opacity-50 cursor-not-allowed'
                        )}
                      >
                        <Upload className="w-12 h-12 text-muted-foreground mb-4" />
                        <p className="font-medium">
                          {t('Click to upload photos', 'फोटो अपलोड करने के लिए क्लिक करें')}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {t('JPG, PNG up to 5MB each', 'JPG, PNG प्रत्येक 5MB तक')}
                        </p>
                        <input
                          type="file"
                          multiple
                          accept="image/*"
                          className="hidden"
                          onChange={handleImageUpload}
                          disabled={formData.images.length >= 10}
                        />
                      </label>

                      {/* Image Previews */}
                      {imagePreviews.length > 0 && (
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          {imagePreviews.map((preview, index) => (
                            <div
                              key={index}
                              className="relative aspect-square rounded-lg overflow-hidden group"
                            >
                              <img
                                src={preview}
                                alt={`Preview ${index + 1}`}
                                className="w-full h-full object-cover"
                              />
                              <button
                                type="button"
                                onClick={() => removeImage(index)}
                                className="absolute top-2 right-2 w-6 h-6 rounded-full bg-destructive text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                <X className="w-4 h-4" />
                              </button>
                              {index === 0 && (
                                <div className="absolute bottom-0 left-0 right-0 bg-primary text-white text-xs text-center py-1">
                                  {t('Cover Photo', 'कवर फोटो')}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}

                      <p className="text-sm text-muted-foreground">
                        {t(
                          'Tip: Add photos of all rooms, bathrooms, kitchen, and balcony for better visibility',
                          'सुझाव: बेहतर विजिबिलिटी के लिए सभी कमरों, बाथरूम, किचन और बालकनी की फोटो जोड़ें'
                        )}
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* Step 6: Owner Details */}
                {currentStep === 6 && (
                  <motion.div
                    key="step6"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="space-y-6"
                  >
                    <div className="space-y-2">
                      <Label>{t('Your Name', 'आपका नाम')} *</Label>
                      <Input
                        placeholder={t('Full Name', 'पूरा नाम')}
                        value={formData.ownerName}
                        onChange={(e) => updateFormData('ownerName', e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>{t('Phone Number', 'फोन नंबर')} *</Label>
                      <div className="flex">
                        <div className="flex items-center px-3 border border-r-0 rounded-l-md bg-muted text-muted-foreground">
                          +91
                        </div>
                        <Input
                          type="tel"
                          placeholder="9876543210"
                          className="rounded-l-none"
                          value={formData.ownerPhone}
                          onChange={(e) =>
                            updateFormData('ownerPhone', e.target.value.replace(/\D/g, '').slice(0, 10))
                          }
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>{t('Email (Optional)', 'ईमेल (वैकल्पिक)')}</Label>
                      <Input
                        type="email"
                        placeholder="owner@example.com"
                        value={formData.ownerEmail}
                        onChange={(e) => updateFormData('ownerEmail', e.target.value)}
                      />
                    </div>

                    <Card className="bg-primary/5 border-primary/20">
                      <CardContent className="p-4">
                        <h4 className="font-semibold mb-2">
                          {t('What happens next?', 'आगे क्या होगा?')}
                        </h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li className="flex items-center gap-2">
                            <Check className="w-4 h-4 text-[#138808]" />
                            {t(
                              'Your property will be reviewed by our team',
                              'आपकी प्रॉपर्टी की हमारी टीम द्वारा समीक्षा की जाएगी'
                            )}
                          </li>
                          <li className="flex items-center gap-2">
                            <Check className="w-4 h-4 text-[#138808]" />
                            {t(
                              'Verification call within 24 hours',
                              '24 घंटे के भीतर सत्यापन कॉल'
                            )}
                          </li>
                          <li className="flex items-center gap-2">
                            <Check className="w-4 h-4 text-[#138808]" />
                            {t(
                              'Property goes live after verification',
                              'सत्यापन के बाद प्रॉपर्टी लाइव होगी'
                            )}
                          </li>
                        </ul>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8 pt-6 border-t">
                <Button
                  type="button"
                  variant="outline"
                  onClick={prevStep}
                  disabled={currentStep === 1}
                  className="gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {t('Previous', 'पिछला')}
                </Button>

                {currentStep < 6 ? (
                  <Button
                    type="button"
                    onClick={nextStep}
                    className="gap-2 bg-gradient-to-r from-[#FF9933] to-[#F97316] text-white"
                  >
                    {t('Next', 'अगला')}
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                ) : (
                  <Button
                    type="button"
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="gap-2 bg-gradient-to-r from-[#138808] to-[#0F6606] text-white"
                  >
                    {isSubmitting ? (
                      t('Submitting...', 'सबमिट हो रहा है...')
                    ) : (
                      <>
                        {t('Submit Listing', 'लिस्टिंग सबमिट करें')}
                        <Check className="w-4 h-4" />
                      </>
                    )}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
