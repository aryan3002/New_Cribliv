'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Phone,
  ArrowRight,
  ArrowLeft,
  Shield,
  BadgeCheck,
  Home,
  User,
  Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Navbar } from '@/components/layout/navbar';
import { useAuthStore, useLanguageStore } from '@/store';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';

type UserType = 'tenant' | 'owner' | 'both';

export default function LoginPage() {
  const router = useRouter();
  const { language } = useLanguageStore();
  const { login, setUser } = useAuthStore();
  const [step, setStep] = React.useState<'phone' | 'otp' | 'usertype'>('phone');
  const [phone, setPhone] = React.useState('');
  const [otp, setOtp] = React.useState(['', '', '', '', '', '']);
  const [userType, setUserType] = React.useState<UserType>('tenant');
  const [isLoading, setIsLoading] = React.useState(false);
  const [resendTimer, setResendTimer] = React.useState(0);
  const otpRefs = React.useRef<(HTMLInputElement | null)[]>([]);

  const t = (en: string, hi: string) => (language === 'en' ? en : hi);

  // Start resend timer
  React.useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length !== 10) {
      toast.error(t('Please enter a valid 10-digit phone number', 'कृपया 10 अंकों का वैध फोन नंबर दर्ज करें'));
      return;
    }
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
    setStep('otp');
    setResendTimer(30);
    toast.success(t('OTP sent to +91 ' + phone, 'OTP भेजा गया +91 ' + phone));
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const otpValue = otp.join('');
    if (otpValue.length !== 6) {
      toast.error(t('Please enter the complete OTP', 'कृपया पूरा OTP दर्ज करें'));
      return;
    }
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    // Demo: Accept any OTP for now
    setIsLoading(false);
    setStep('usertype');
  };

  const handleResendOtp = async () => {
    if (resendTimer > 0) return;
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
    setResendTimer(30);
    toast.success(t('OTP resent successfully', 'OTP पुनः भेजा गया'));
  };

  const handleUserTypeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Create demo user
    const demoUser = {
      id: 'user_' + Date.now(),
      name: '',
      email: '',
      phone,
      userType,
      profileCompleted: false,
      isVerified: false,
      createdAt: new Date().toISOString(),
    };
    
    setUser(demoUser);
    login('demo_token');
    setIsLoading(false);
    toast.success(t('Welcome to CribLiv!', 'CribLiv में आपका स्वागत है!'));
    router.push('/dashboard');
  };

  const goBack = () => {
    if (step === 'otp') {
      setStep('phone');
      setOtp(['', '', '', '', '', '']);
    } else if (step === 'usertype') {
      setStep('otp');
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
    exit: { opacity: 0, x: -20, transition: { duration: 0.3 } },
  };

  return (
    <main className="min-h-screen">
      <Navbar />
      
      <div className="pt-20 min-h-screen flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-gradient-to-br from-[#FF9933]/10 via-background to-[#138808]/10" />
        
        <Card className="relative w-full max-w-md border-2 glass">
          <CardHeader className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-[#FF9933] to-[#138808] flex items-center justify-center">
              <Home className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-2xl">
              {step === 'phone' && t('Welcome to CribLiv', 'CribLiv में आपका स्वागत है')}
              {step === 'otp' && t('Verify OTP', 'OTP सत्यापित करें')}
              {step === 'usertype' && t("You're almost there!", 'आप लगभग पहुँच गए!')}
            </CardTitle>
            <CardDescription>
              {step === 'phone' && t('Enter your phone number to continue', 'जारी रखने के लिए अपना फोन नंबर दर्ज करें')}
              {step === 'otp' && t(`We've sent a 6-digit OTP to +91 ${phone}`, `हमने +91 ${phone} पर 6 अंकों का OTP भेजा है`)}
              {step === 'usertype' && t('How would you like to use CribLiv?', 'आप CribLiv का उपयोग कैसे करना चाहेंगे?')}
            </CardDescription>
          </CardHeader>

          <CardContent>
            {step !== 'phone' && (
              <Button
                variant="ghost"
                size="sm"
                onClick={goBack}
                className="mb-4 gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                {t('Back', 'वापस')}
              </Button>
            )}

            <AnimatePresence mode="wait">
              {/* Phone Step */}
              {step === 'phone' && (
                <motion.form
                  key="phone"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  onSubmit={handlePhoneSubmit}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <Label htmlFor="phone">{t('Phone Number', 'फोन नंबर')}</Label>
                    <div className="flex">
                      <div className="flex items-center px-3 border border-r-0 rounded-l-md bg-muted text-muted-foreground">
                        +91
                      </div>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="9876543210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                        className="rounded-l-none"
                        autoFocus
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#FF9933] to-[#F97316] text-white"
                    size="lg"
                    disabled={isLoading || phone.length !== 10}
                  >
                    {isLoading ? (
                      t('Sending OTP...', 'OTP भेजा जा रहा है...')
                    ) : (
                      <>
                        {t('Get OTP', 'OTP प्राप्त करें')}
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </>
                    )}
                  </Button>

                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-background px-2 text-muted-foreground">
                        {t('Or continue with', 'या इसके साथ जारी रखें')}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <Button variant="outline" type="button" disabled>
                      <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                        <path
                          fill="currentColor"
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        />
                        <path
                          fill="currentColor"
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        />
                        <path
                          fill="currentColor"
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        />
                        <path
                          fill="currentColor"
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        />
                      </svg>
                      Google
                    </Button>
                    <Button variant="outline" type="button" disabled>
                      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                      Facebook
                    </Button>
                  </div>

                  <p className="text-center text-sm text-muted-foreground">
                    {t('By continuing, you agree to our', 'जारी रखकर, आप हमारी')}{' '}
                    <Link href="/terms" className="text-primary hover:underline">
                      {t('Terms of Service', 'सेवा की शर्तों')}
                    </Link>{' '}
                    {t('and', 'और')}{' '}
                    <Link href="/privacy" className="text-primary hover:underline">
                      {t('Privacy Policy', 'गोपनीयता नीति')}
                    </Link>
                  </p>
                </motion.form>
              )}

              {/* OTP Step */}
              {step === 'otp' && (
                <motion.form
                  key="otp"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  onSubmit={handleOtpSubmit}
                  className="space-y-6"
                >
                  <div className="space-y-4">
                    <Label>{t('Enter OTP', 'OTP दर्ज करें')}</Label>
                    <div className="flex justify-center gap-2">
                      {otp.map((digit, index) => (
                        <Input
                          key={index}
                          ref={(el) => { otpRefs.current[index] = el; }}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleOtpChange(index, e.target.value.replace(/\D/g, ''))}
                          onKeyDown={(e) => handleOtpKeyDown(index, e)}
                          className="w-12 h-12 text-center text-xl font-bold"
                          autoFocus={index === 0}
                        />
                      ))}
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#FF9933] to-[#F97316] text-white"
                    size="lg"
                    disabled={isLoading || otp.join('').length !== 6}
                  >
                    {isLoading ? (
                      t('Verifying...', 'सत्यापित हो रहा है...')
                    ) : (
                      <>
                        {t('Verify OTP', 'OTP सत्यापित करें')}
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </>
                    )}
                  </Button>

                  <div className="text-center">
                    <p className="text-sm text-muted-foreground mb-2">
                      {t("Didn't receive the OTP?", 'OTP नहीं मिला?')}
                    </p>
                    <Button
                      type="button"
                      variant="link"
                      onClick={handleResendOtp}
                      disabled={resendTimer > 0}
                      className="text-primary"
                    >
                      {resendTimer > 0 ? (
                        t(`Resend in ${resendTimer}s`, `${resendTimer} सेकंड में पुनः भेजें`)
                      ) : (
                        t('Resend OTP', 'OTP पुनः भेजें')
                      )}
                    </Button>
                  </div>

                  <div className="flex items-center gap-2 p-3 rounded-lg bg-muted text-sm">
                    <Shield className="w-5 h-5 text-[#138808]" />
                    <span className="text-muted-foreground">
                      {t('Your phone number is safe with us', 'आपका फोन नंबर हमारे पास सुरक्षित है')}
                    </span>
                  </div>
                </motion.form>
              )}

              {/* User Type Step */}
              {step === 'usertype' && (
                <motion.form
                  key="usertype"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  onSubmit={handleUserTypeSubmit}
                  className="space-y-6"
                >
                  <RadioGroup
                    value={userType}
                    onValueChange={(value: UserType) => setUserType(value)}
                    className="grid gap-4"
                  >
                    <Label
                      htmlFor="tenant"
                      className={cn(
                        'flex items-center gap-4 p-4 rounded-lg border-2 cursor-pointer transition-all',
                        userType === 'tenant'
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50'
                      )}
                    >
                      <RadioGroupItem value="tenant" id="tenant" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 font-semibold">
                          <User className="w-5 h-5 text-[#FF9933]" />
                          {t("I'm looking for a home", 'मैं घर ढूंढ रहा/रही हूं')}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {t('Find verified rental properties', 'सत्यापित किराये की प्रॉपर्टी खोजें')}
                        </p>
                      </div>
                    </Label>

                    <Label
                      htmlFor="owner"
                      className={cn(
                        'flex items-center gap-4 p-4 rounded-lg border-2 cursor-pointer transition-all',
                        userType === 'owner'
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50'
                      )}
                    >
                      <RadioGroupItem value="owner" id="owner" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 font-semibold">
                          <Home className="w-5 h-5 text-[#138808]" />
                          {t('I want to list my property', 'मैं अपनी प्रॉपर्टी लिस्ट करना चाहता/चाहती हूं')}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {t('List your property for free', 'अपनी प्रॉपर्टी मुफ्त में लिस्ट करें')}
                        </p>
                      </div>
                    </Label>

                    <Label
                      htmlFor="both"
                      className={cn(
                        'flex items-center gap-4 p-4 rounded-lg border-2 cursor-pointer transition-all',
                        userType === 'both'
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50'
                      )}
                    >
                      <RadioGroupItem value="both" id="both" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 font-semibold">
                          <Users className="w-5 h-5 text-primary" />
                          {t('Both', 'दोनों')}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {t('Search and list properties', 'प्रॉपर्टी खोजें और लिस्ट करें')}
                        </p>
                      </div>
                    </Label>
                  </RadioGroup>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#FF9933] to-[#F97316] text-white"
                    size="lg"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      t('Setting up your account...', 'आपका अकाउंट सेट हो रहा है...')
                    ) : (
                      <>
                        {t('Continue', 'जारी रखें')}
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </>
                    )}
                  </Button>

                  <div className="flex items-center gap-2 p-3 rounded-lg bg-muted text-sm">
                    <BadgeCheck className="w-5 h-5 text-[#FF9933]" />
                    <span className="text-muted-foreground">
                      {t('You can change this later in settings', 'आप इसे बाद में सेटिंग्स में बदल सकते हैं')}
                    </span>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
