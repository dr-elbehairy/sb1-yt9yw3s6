'use client';

import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Home() {
  const { t, language } = useLanguage();
  const { user } = useAuth();

  const features = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: t('home.features.waiScoring.title'),
      description: t('home.features.waiScoring.description'),
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: t('home.features.recommendations.title'),
      description: t('home.features.recommendations.description'),
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
        </svg>
      ),
      title: t('home.features.bilingual.title'),
      description: t('home.features.bilingual.description'),
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      title: t('home.features.analytics.title'),
      description: t('home.features.analytics.description'),
    },
  ];

  const wcagPrinciples = [
    {
      title: language === 'ar' ? 'قابل للإدراك' : 'Perceivable',
      description: language === 'ar'
        ? 'يجب أن تكون المعلومات ومكونات واجهة المستخدم قابلة للعرض بطرق يمكن إدراكها'
        : 'Information and UI components must be presentable in ways users can perceive',
      color: 'primary',
    },
    {
      title: language === 'ar' ? 'قابل للتشغيل' : 'Operable',
      description: language === 'ar'
        ? 'يجب أن تكون مكونات واجهة المستخدم والتنقل قابلة للتشغيل'
        : 'UI components and navigation must be operable',
      color: 'secondary',
    },
    {
      title: language === 'ar' ? 'قابل للفهم' : 'Understandable',
      description: language === 'ar'
        ? 'يجب أن تكون المعلومات وتشغيل واجهة المستخدم مفهومة'
        : 'Information and UI operation must be understandable',
      color: 'success',
    },
    {
      title: language === 'ar' ? 'قوي' : 'Robust',
      description: language === 'ar'
        ? 'يجب أن يكون المحتوى قوياً بما يكفي ليتم تفسيره بشكل موثوق'
        : 'Content must be robust enough to be interpreted reliably',
      color: 'warning',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 to-white py-20 sm:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center fade-in">
              <h1 className="text-4xl font-bold tracking-tight text-neutral-900 sm:text-6xl mb-6">
                {t('home.title')}
              </h1>
              <p className="text-xl text-neutral-600 mb-4">
                {t('home.subtitle')}
              </p>
              <p className="text-lg text-neutral-500 mb-8">
                {t('home.description')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                {user ? (
                  <Link href="/dashboard" className="btn-primary">
                    {t('dashboard.title')}
                  </Link>
                ) : (
                  <Link href="/signup" className="btn-primary">
                    {t('home.getStarted')}
                  </Link>
                )}
                <Link href="/demo" className="btn-secondary">
                  {t('home.tryDemo')}
                </Link>
              </div>
            </div>
          </div>

          <div className="absolute inset-0 -z-10 overflow-hidden">
            <svg
              className="absolute left-[50%] top-0 h-[64rem] w-[128rem] -translate-x-1/2 stroke-primary-200 [mask-image:radial-gradient(64rem_34rem_at_center,white,transparent)]"
              aria-hidden="true"
            >
              <defs>
                <pattern
                  id="grid-pattern"
                  width={200}
                  height={200}
                  x="50%"
                  y={-1}
                  patternUnits="userSpaceOnUse"
                >
                  <path d="M.5 200V.5H200" fill="none" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" strokeWidth={0} fill="url(#grid-pattern)" />
            </svg>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-neutral-900 mb-4">
                {t('home.features.title')}
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                {language === 'ar'
                  ? 'حلول شاملة لتقييم إتاحة الويب مع تحليلات متقدمة وتوصيات قابلة للتنفيذ'
                  : 'Comprehensive web accessibility assessment solutions with advanced analytics and actionable recommendations'
                }
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="card text-center fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-100 text-primary-600 mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-neutral-600">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-neutral-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-neutral-900 mb-4">
                {language === 'ar' ? 'مبادئ WCAG الأربعة' : 'The Four WCAG Principles'}
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                {language === 'ar'
                  ? 'نقوم بتقييم موقعك بناءً على المبادئ الأساسية الأربعة لإرشادات إتاحة محتوى الويب'
                  : 'We assess your website based on the four foundational principles of Web Content Accessibility Guidelines'
                }
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {wcagPrinciples.map((principle, index) => (
                <div
                  key={index}
                  className="card fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`inline-flex px-3 py-1 rounded-full bg-${principle.color}-100 text-${principle.color}-700 text-sm font-medium mb-3`}>
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                    {principle.title}
                  </h3>
                  <p className="text-neutral-600">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-primary-600 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-6">
              {language === 'ar'
                ? 'جاهز للبدء؟'
                : 'Ready to Get Started?'
              }
            </h2>
            <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
              {language === 'ar'
                ? 'ابدأ في تحسين إتاحة موقعك اليوم مع واقب - المنصة الاحترافية لتقييم إتاحة الويب'
                : 'Start improving your website accessibility today with WAQIB - Professional Web Accessibility Assessment Platform'
              }
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {user ? (
                <Link href="/dashboard" className="bg-white text-primary-600 hover:bg-primary-50 px-8 py-3 rounded-md font-semibold transition-all">
                  {t('dashboard.title')}
                </Link>
              ) : (
                <Link href="/signup" className="bg-white text-primary-600 hover:bg-primary-50 px-8 py-3 rounded-md font-semibold transition-all">
                  {t('home.getStarted')}
                </Link>
              )}
              <Link href="/demo" className="bg-primary-700 text-white hover:bg-primary-800 px-8 py-3 rounded-md font-semibold transition-all">
                {t('home.tryDemo')}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
