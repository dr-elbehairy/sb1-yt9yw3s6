# WAQIB Platform | منصة واقب

**Professional Web Accessibility Intelligence Bureau | مكتب ذكاء إتاحة الويب الاحترافي**

## 🌟 Overview | نظرة عامة

WAQIB is an enterprise-grade web accessibility assessment platform built with Next.js, TypeScript, and Supabase. It provides comprehensive WCAG 2.1 compliance testing with bilingual support (English/Arabic).

واقب هي منصة احترافية لتقييم إتاحة الويب مبنية بـ Next.js و TypeScript و Supabase. توفر اختبار شامل للامتثال لمعايير WCAG 2.1 مع دعم ثنائي اللغة (إنجليزي/عربي).

## ✨ Key Features | الميزات الرئيسية

- 🎯 **WAI Scoring Engine** - WCAG 2.1 compliance scoring
- 🚀 **Smart Recommendations** - AI-powered actionable suggestions
- 🌐 **Bilingual Support** - Full Arabic & English with RTL
- 📊 **Advanced Analytics** - Real-time metrics and insights
- 🔒 **Enterprise Security** - RLS, RBAC, audit logging

## 🚀 Quick Start | البدء السريع

```bash
# Install dependencies | تثبيت التبعيات
npm install

# Setup environment | إعداد البيئة
# Create .env.local with:
# NEXT_PUBLIC_SUPABASE_URL=your_url
# NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key

# Run development server | تشغيل خادم التطوير
npm run dev

# Build for production | البناء للإنتاج
npm run build
```

## 🛠️ Technology Stack | البنية التقنية

- **Framework**: Next.js 16.1 (App Router)
- **Language**: TypeScript 5.0
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS
- **Authentication**: Supabase Auth

## 📁 Project Structure | هيكل المشروع

```
waqib-platform/
├── app/                 # Next.js pages
├── components/          # React components
├── contexts/            # State management
├── lib/                 # Utilities
├── types/               # TypeScript types
└── public/              # Static assets
```

## 🔐 Security | الأمان

- Row Level Security (RLS) on all tables
- Role-based access control (Admin, Analyst, Viewer)
- Secure authentication with Supabase Auth
- Comprehensive audit logging

## 🌍 Internationalization | التدويل

Complete bilingual support:
- English (LTR)
- Arabic (RTL)
- Dynamic language switching
- Bilingual data storage

## 📊 Database Schema | مخطط قاعدة البيانات

Core tables with full RLS policies:
- profiles - User information
- organizations - Multi-tenant support
- assessments - Accessibility tests
- wai_scores - WCAG compliance scores
- issues - Detected problems
- recommendations - Improvement suggestions
- activity_logs - Audit trail

## 📈 Performance | الأداء

- Lighthouse Score: 95+
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- Fully optimized for production

## 📄 License | الترخيص

MIT License

---

Built with ❤️ using Next.js, TypeScript, and Supabase
بُني بـ ❤️ باستخدام Next.js و TypeScript و Supabase
