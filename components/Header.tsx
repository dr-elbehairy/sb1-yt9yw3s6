'use client';

import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { useState } from 'react';

export default function Header() {
  const { t, language, setLanguage } = useLanguage();
  const { user, profile, signOut } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center space-x-2 rtl:space-x-reverse">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary-600 text-white font-bold text-xl">
                {language === 'ar' ? 'و' : 'W'}
              </div>
              <span className="font-bold text-xl">
                {language === 'ar' ? 'واقب' : 'WAQIB'}
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <Link href="/" className="text-sm font-medium hover:text-primary-600 transition-colors">
                {t('nav.home')}
              </Link>
              {user && (
                <>
                  <Link href="/dashboard" className="text-sm font-medium hover:text-primary-600 transition-colors">
                    {t('nav.dashboard')}
                  </Link>
                  <Link href="/assessments" className="text-sm font-medium hover:text-primary-600 transition-colors">
                    {t('nav.assessments')}
                  </Link>
                  <Link href="/reports" className="text-sm font-medium hover:text-primary-600 transition-colors">
                    {t('nav.reports')}
                  </Link>
                  {profile?.role === 'admin' && (
                    <>
                      <Link href="/organizations" className="text-sm font-medium hover:text-primary-600 transition-colors">
                        {t('nav.organizations')}
                      </Link>
                      <Link href="/users" className="text-sm font-medium hover:text-primary-600 transition-colors">
                        {t('nav.users')}
                      </Link>
                    </>
                  )}
                </>
              )}
              <Link href="/demo" className="text-sm font-medium text-secondary-600 hover:text-secondary-700 transition-colors">
                {t('nav.demo')}
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleLanguage}
              className="px-3 py-1.5 text-sm font-medium border border-neutral-300 rounded-md hover:bg-neutral-50 transition-colors"
              aria-label={t('common.language')}
            >
              {language === 'en' ? 'العربية' : 'English'}
            </button>

            {user ? (
              <div className="hidden md:flex items-center gap-3">
                <Link href="/profile" className="flex items-center gap-2 px-3 py-1.5 hover:bg-neutral-50 rounded-md transition-colors">
                  <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-medium">
                    {profile?.full_name_en?.charAt(0) || 'U'}
                  </div>
                  <span className="text-sm font-medium">
                    {language === 'ar' ? profile?.full_name_ar : profile?.full_name_en}
                  </span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 text-sm font-medium text-error-600 hover:bg-error-50 rounded-md transition-colors"
                >
                  {t('common.logout')}
                </button>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-3">
                <Link href="/login" className="px-4 py-2 text-sm font-medium hover:text-primary-600 transition-colors">
                  {t('common.login')}
                </Link>
                <Link href="/signup" className="btn-primary">
                  {t('common.signup')}
                </Link>
              </div>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-neutral-50 rounded-md transition-colors"
              aria-label="Menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t fade-in">
            <nav className="flex flex-col gap-3">
              <Link href="/" className="px-4 py-2 text-sm font-medium hover:bg-neutral-50 rounded-md transition-colors">
                {t('nav.home')}
              </Link>
              {user ? (
                <>
                  <Link href="/dashboard" className="px-4 py-2 text-sm font-medium hover:bg-neutral-50 rounded-md transition-colors">
                    {t('nav.dashboard')}
                  </Link>
                  <Link href="/assessments" className="px-4 py-2 text-sm font-medium hover:bg-neutral-50 rounded-md transition-colors">
                    {t('nav.assessments')}
                  </Link>
                  <Link href="/reports" className="px-4 py-2 text-sm font-medium hover:bg-neutral-50 rounded-md transition-colors">
                    {t('nav.reports')}
                  </Link>
                  <Link href="/profile" className="px-4 py-2 text-sm font-medium hover:bg-neutral-50 rounded-md transition-colors">
                    {t('common.profile')}
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="px-4 py-2 text-sm font-medium text-error-600 hover:bg-error-50 rounded-md transition-colors text-left rtl:text-right"
                  >
                    {t('common.logout')}
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" className="px-4 py-2 text-sm font-medium hover:bg-neutral-50 rounded-md transition-colors">
                    {t('common.login')}
                  </Link>
                  <Link href="/signup" className="px-4 py-2 text-sm font-medium bg-primary-600 text-white hover:bg-primary-700 rounded-md transition-colors text-center">
                    {t('common.signup')}
                  </Link>
                </>
              )}
              <Link href="/demo" className="px-4 py-2 text-sm font-medium text-secondary-600 hover:bg-secondary-50 rounded-md transition-colors">
                {t('nav.demo')}
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
