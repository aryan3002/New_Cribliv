'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  Sun,
  Moon,
  Globe,
  User,
  Home,
  Building2,
  HelpCircle,
  Sparkles,
  Accessibility,
  LogOut,
  Settings,
  Heart,
  Plus,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useThemeStore, useLanguageStore, useAuthStore } from '@/store';
import { NAV_ITEMS } from '@/lib/constants';
import { cn } from '@/lib/utils';

export function Navbar() {
  const router = useRouter();
  const [isScrolled, setIsScrolled] = React.useState(false);
  const { theme, setTheme, simpleMode, toggleSimpleMode } = useThemeStore();
  const { language, setLanguage } = useLanguageStore();
  const { user, isAuthenticated, logout } = useAuthStore();

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const t = (en: string, hi: string) => (language === 'en' ? en : hi);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-background/80 backdrop-blur-lg shadow-sm border-b'
          : 'bg-transparent'
      )}
    >
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF9933] to-[#F97316] flex items-center justify-center">
              <Home className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold">
              <span className="text-gradient">Crib</span>
              <span className="text-foreground">Liv</span>
            </span>
          </motion.div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href}>
              <Button
                variant="ghost"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {t(item.label, item.labelHi)}
              </Button>
            </Link>
          ))}
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-2">
          {/* Language Toggle */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="hidden sm:flex">
                <Globe className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setLanguage('en')}>
                <span className={language === 'en' ? 'font-bold' : ''}>
                  English
                </span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLanguage('hi')}>
                <span className={language === 'hi' ? 'font-bold' : ''}>
                  हिंदी
                </span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Theme Toggle */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="hidden sm:flex">
                <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setTheme('light')}>
                <Sun className="mr-2 h-4 w-4" />
                Light
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme('dark')}>
                <Moon className="mr-2 h-4 w-4" />
                Dark
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme('system')}>
                <span className="mr-2">💻</span>
                System
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <div className="px-2 py-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Accessibility className="h-4 w-4" />
                  <span className="text-sm">Simple Mode</span>
                </div>
                <Switch
                  checked={simpleMode}
                  onCheckedChange={toggleSimpleMode}
                />
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Auth Buttons - Desktop */}
          <div className="hidden md:flex items-center gap-2">
            {isAuthenticated && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="gap-2">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="bg-gradient-to-r from-[#FF9933] to-[#138808] text-white text-sm">
                        {user.name ? user.name.charAt(0) : user.phone.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="hidden lg:inline">
                      {user.name || `+91 ${user.phone.slice(0, 5)}...`}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <div className="px-2 py-1.5">
                    <p className="text-sm font-medium">{user.name || t('User', 'यूजर')}</p>
                    <p className="text-xs text-muted-foreground">+91 {user.phone}</p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard" className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      {t('Dashboard', 'डैशबोर्ड')}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard?tab=favorites" className="flex items-center gap-2">
                      <Heart className="w-4 h-4" />
                      {t('Saved Properties', 'सेव की गई प्रॉपर्टी')}
                    </Link>
                  </DropdownMenuItem>
                  {(user.userType === 'owner' || user.userType === 'both') && (
                    <DropdownMenuItem asChild>
                      <Link href="/list-property" className="flex items-center gap-2">
                        <Plus className="w-4 h-4" />
                        {t('List Property', 'प्रॉपर्टी लिस्ट करें')}
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard?tab=settings" className="flex items-center gap-2">
                      <Settings className="w-4 h-4" />
                      {t('Settings', 'सेटिंग्स')}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem 
                    onClick={() => {
                      logout();
                      router.push('/');
                    }}
                    className="text-destructive flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    {t('Logout', 'लॉग आउट')}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="ghost">{t('Sign In', 'साइन इन')}</Button>
                </Link>
                <Link href="/login">
                  <Button className="bg-gradient-to-r from-[#FF9933] to-[#F97316] hover:opacity-90 text-white">
                    {t('Register', 'रजिस्टर')}
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[350px]">
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between mb-8">
                  <Link href="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FF9933] to-[#F97316] flex items-center justify-center">
                      <Home className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xl font-bold">
                      <span className="text-gradient">Crib</span>
                      <span className="text-foreground">Liv</span>
                    </span>
                  </Link>
                </div>

                <nav className="flex flex-col gap-2">
                  {NAV_ITEMS.map((item) => (
                    <SheetClose asChild key={item.href}>
                      <Link
                        href={item.href}
                        className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-muted transition-colors"
                      >
                        {item.href.includes('list') && (
                          <Building2 className="h-5 w-5" />
                        )}
                        {item.href.includes('about') && (
                          <User className="h-5 w-5" />
                        )}
                        {item.href.includes('how') && (
                          <HelpCircle className="h-5 w-5" />
                        )}
                        {item.href.includes('features') && (
                          <Sparkles className="h-5 w-5" />
                        )}
                        <span>{t(item.label, item.labelHi)}</span>
                      </Link>
                    </SheetClose>
                  ))}
                </nav>

                <div className="border-t my-4" />

                {/* Mobile Language & Theme */}
                <div className="flex flex-col gap-4 px-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">
                      {t('Language', 'भाषा')}
                    </span>
                    <div className="flex gap-2">
                      <Button
                        variant={language === 'en' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setLanguage('en')}
                      >
                        EN
                      </Button>
                      <Button
                        variant={language === 'hi' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setLanguage('hi')}
                      >
                        हि
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">
                      {t('Theme', 'थीम')}
                    </span>
                    <div className="flex gap-2">
                      <Button
                        variant={theme === 'light' ? 'default' : 'outline'}
                        size="icon"
                        onClick={() => setTheme('light')}
                      >
                        <Sun className="h-4 w-4" />
                      </Button>
                      <Button
                        variant={theme === 'dark' ? 'default' : 'outline'}
                        size="icon"
                        onClick={() => setTheme('dark')}
                      >
                        <Moon className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Accessibility className="h-4 w-4" />
                      <span className="text-sm font-medium">
                        {t('Simple Mode', 'सरल मोड')}
                      </span>
                    </div>
                    <Switch
                      checked={simpleMode}
                      onCheckedChange={toggleSimpleMode}
                    />
                  </div>
                </div>

                <div className="mt-auto flex flex-col gap-2 px-4 pb-4">
                  {isAuthenticated && user ? (
                    <>
                      <div className="flex items-center gap-3 p-3 rounded-lg bg-muted mb-2">
                        <Avatar className="w-10 h-10">
                          <AvatarFallback className="bg-gradient-to-r from-[#FF9933] to-[#138808] text-white">
                            {user.name ? user.name.charAt(0) : user.phone.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{user.name || t('User', 'यूजर')}</p>
                          <p className="text-xs text-muted-foreground">+91 {user.phone}</p>
                        </div>
                      </div>
                      <SheetClose asChild>
                        <Link href="/dashboard">
                          <Button variant="outline" className="w-full">
                            {t('Dashboard', 'डैशबोर्ड')}
                          </Button>
                        </Link>
                      </SheetClose>
                      <SheetClose asChild>
                        <Button 
                          variant="ghost" 
                          className="w-full text-destructive"
                          onClick={() => {
                            logout();
                            router.push('/');
                          }}
                        >
                          {t('Logout', 'लॉग आउट')}
                        </Button>
                      </SheetClose>
                    </>
                  ) : (
                    <>
                      <SheetClose asChild>
                        <Link href="/login">
                          <Button variant="outline" className="w-full">
                            {t('Sign In', 'साइन इन')}
                          </Button>
                        </Link>
                      </SheetClose>
                      <SheetClose asChild>
                        <Link href="/login">
                          <Button className="w-full bg-gradient-to-r from-[#FF9933] to-[#F97316] text-white">
                            {t('Register', 'रजिस्टर')}
                          </Button>
                        </Link>
                      </SheetClose>
                    </>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </motion.header>
  );
}
