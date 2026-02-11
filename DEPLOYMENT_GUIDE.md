# WAQIB Platform - Deployment Guide
# دليل النشر - منصة واقب

[English](#english) | [العربية](#arabic)

---

<a name="english"></a>
## 🚀 English Deployment Guide

### Overview

This guide provides comprehensive instructions for deploying the WAQIB platform to production environments.

### Prerequisites

Before deploying, ensure you have:

- ✅ Node.js 18.0 or higher installed
- ✅ Supabase project created
- ✅ Database migrations applied
- ✅ Environment variables configured
- ✅ Domain name (optional)
- ✅ Vercel account (recommended) or other hosting provider

### Step 1: Database Setup

#### 1.1 Create Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Click "New Project"
3. Fill in project details:
   - Name: WAQIB Production
   - Database Password: (strong password)
   - Region: (closest to your users)

#### 1.2 Apply Database Migrations

The database schema has been pre-configured. To verify:

1. Navigate to SQL Editor in Supabase Dashboard
2. Check that all tables exist:
   - profiles
   - organizations
   - assessments
   - wai_scores
   - issues
   - recommendations
   - activity_logs

3. Verify RLS policies are enabled on all tables

#### 1.3 Configure Auth Settings

1. Go to Authentication → Settings
2. Configure:
   - Site URL: Your production domain
   - Redirect URLs: Add your production domain
   - Email templates: Customize (optional)
   - Email confirmation: Disabled by default

### Step 2: Environment Configuration

#### 2.1 Get Supabase Credentials

From your Supabase project dashboard:

1. Go to Settings → API
2. Copy the following:
   - Project URL
   - anon/public key

#### 2.2 Create Production Environment File

Create `.env.production` or configure in your hosting provider:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### Step 3: Deployment Options

#### Option A: Deploy to Vercel (Recommended)

##### 3.1 Install Vercel CLI

```bash
npm install -g vercel
```

##### 3.2 Login to Vercel

```bash
vercel login
```

##### 3.3 Deploy

```bash
# First deployment
vercel

# Production deployment
vercel --prod
```

##### 3.4 Configure Environment Variables in Vercel

1. Go to your project in Vercel Dashboard
2. Settings → Environment Variables
3. Add:
   - \`NEXT_PUBLIC_SUPABASE_URL\`
   - \`NEXT_PUBLIC_SUPABASE_ANON_KEY\`

##### 3.5 Deploy from Git (Alternative)

1. Push your code to GitHub
2. Go to [https://vercel.com/new](https://vercel.com/new)
3. Import your repository
4. Configure environment variables
5. Deploy

#### Option B: Deploy to Other Platforms

##### Netlify

```bash
# Build command
npm run build

# Publish directory
.next

# Environment variables
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

##### Railway

1. Connect your GitHub repository
2. Add environment variables
3. Railway will auto-detect Next.js

##### Docker

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

### Step 4: Custom Domain Setup

#### 4.1 Configure Domain in Hosting Provider

**Vercel:**
1. Go to Project Settings → Domains
2. Add your domain
3. Follow DNS configuration instructions

#### 4.2 Update Supabase Settings

1. Go to Supabase Dashboard → Authentication → Settings
2. Update Site URL to your custom domain
3. Add custom domain to Redirect URLs

### Step 5: Post-Deployment Checklist

#### 5.1 Verify Deployment

- ✅ Website loads correctly
- ✅ Both English and Arabic languages work
- ✅ RTL layout displays correctly
- ✅ Authentication works (sign up/login)
- ✅ Database connections successful
- ✅ All pages accessible
- ✅ Responsive design on mobile/tablet/desktop

#### 5.2 Performance Testing

Run Lighthouse audit:

```bash
npm install -g lighthouse
lighthouse https://your-domain.com --view
```

Target scores:
- Performance: 90+
- Accessibility: 100
- Best Practices: 100
- SEO: 90+

#### 5.3 Security Audit

- ✅ HTTPS enabled
- ✅ Environment variables secure
- ✅ RLS policies active
- ✅ No sensitive data in client-side code
- ✅ CORS configured correctly

### Step 6: Monitoring Setup

#### 6.1 Vercel Analytics (if using Vercel)

Already enabled automatically.

#### 6.2 Supabase Analytics

Available in Supabase Dashboard → Reports

#### 6.3 Error Tracking (Optional)

Consider integrating:
- Sentry
- LogRocket
- Datadog

### Step 7: Backup Strategy

#### 7.1 Database Backups

Supabase provides:
- Automatic daily backups (Pro plan)
- Point-in-time recovery (Pro plan)

Manual backup:

```bash
# Using Supabase CLI
supabase db dump -f backup.sql
```

#### 7.2 Code Backups

Ensure your code is:
- Pushed to GitHub
- Tagged with version numbers
- Regularly committed

### Troubleshooting

#### Issue: Build Fails

**Solution:**
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

#### Issue: Environment Variables Not Loading

**Solution:**
- Verify variables are set in hosting provider
- Ensure variable names start with \`NEXT_PUBLIC_\`
- Redeploy after adding variables

#### Issue: Database Connection Fails

**Solution:**
- Check Supabase project is active
- Verify credentials are correct
- Check RLS policies aren't blocking access

#### Issue: Authentication Not Working

**Solution:**
- Verify Site URL in Supabase matches deployment URL
- Check Redirect URLs include your domain
- Ensure email templates are configured

### Maintenance

#### Regular Tasks

**Weekly:**
- Check error logs
- Monitor performance metrics
- Review user feedback

**Monthly:**
- Update dependencies
- Review security advisories
- Audit database performance

**Quarterly:**
- Full security audit
- Performance optimization
- Feature review

### Scaling Considerations

#### Database

- Supabase auto-scales read replicas
- Consider upgrading plan for more resources
- Implement caching for frequent queries

#### Application

- Vercel automatically scales
- CDN handles static assets
- Implement rate limiting if needed

### Support

For deployment issues:
- Email: support@waqib.com
- Documentation: https://docs.waqib.com
- GitHub Issues: https://github.com/waqib/platform/issues

---

<a name="arabic"></a>
## 🚀 دليل النشر باللغة العربية

### نظرة عامة

يوفر هذا الدليل تعليمات شاملة لنشر منصة واقب في بيئات الإنتاج.

### المتطلبات المسبقة

قبل النشر، تأكد من توفر:

- ✅ Node.js 18.0 أو أحدث مثبت
- ✅ مشروع Supabase منشأ
- ✅ تطبيق migrations قاعدة البيانات
- ✅ تكوين متغيرات البيئة
- ✅ اسم نطاق (اختياري)
- ✅ حساب Vercel (موصى به) أو مزود استضافة آخر

### الخطوة 1: إعداد قاعدة البيانات

#### 1.1 إنشاء مشروع Supabase

1. انتقل إلى [https://supabase.com](https://supabase.com)
2. انقر على "مشروع جديد"
3. املأ تفاصيل المشروع:
   - الاسم: WAQIB Production
   - كلمة مرور قاعدة البيانات: (كلمة مرور قوية)
   - المنطقة: (الأقرب لمستخدميك)

#### 1.2 تطبيق Migrations قاعدة البيانات

تم تكوين مخطط قاعدة البيانات مسبقاً. للتحقق:

1. انتقل إلى محرر SQL في لوحة تحكم Supabase
2. تحقق من وجود جميع الجداول:
   - profiles
   - organizations
   - assessments
   - wai_scores
   - issues
   - recommendations
   - activity_logs

3. تحقق من تفعيل سياسات RLS على جميع الجداول

#### 1.3 تكوين إعدادات المصادقة

1. انتقل إلى Authentication → Settings
2. قم بتكوين:
   - Site URL: نطاق الإنتاج الخاص بك
   - Redirect URLs: أضف نطاق الإنتاج
   - قوالب البريد الإلكتروني: خصص (اختياري)
   - تأكيد البريد الإلكتروني: معطل افتراضياً

### الخطوة 2: تكوين البيئة

#### 2.1 الحصول على بيانات اعتماد Supabase

من لوحة تحكم مشروع Supabase:

1. انتقل إلى Settings → API
2. انسخ التالي:
   - Project URL
   - anon/public key

#### 2.2 إنشاء ملف بيئة الإنتاج

أنشئ \`.env.production\` أو قم بالتكوين في مزود الاستضافة:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### الخطوة 3: خيارات النشر

#### الخيار أ: النشر على Vercel (موصى به)

##### 3.1 تثبيت Vercel CLI

```bash
npm install -g vercel
```

##### 3.2 تسجيل الدخول إلى Vercel

```bash
vercel login
```

##### 3.3 النشر

```bash
# النشر الأول
vercel

# نشر الإنتاج
vercel --prod
```

##### 3.4 تكوين متغيرات البيئة في Vercel

1. انتقل إلى مشروعك في لوحة تحكم Vercel
2. Settings → Environment Variables
3. أضف:
   - \`NEXT_PUBLIC_SUPABASE_URL\`
   - \`NEXT_PUBLIC_SUPABASE_ANON_KEY\`

### الخطوة 4: إعداد النطاق المخصص

#### 4.1 تكوين النطاق في مزود الاستضافة

**Vercel:**
1. انتقل إلى Project Settings → Domains
2. أضف نطاقك
3. اتبع تعليمات تكوين DNS

#### 4.2 تحديث إعدادات Supabase

1. انتقل إلى Supabase Dashboard → Authentication → Settings
2. حدث Site URL إلى نطاقك المخصص
3. أضف النطاق المخصص إلى Redirect URLs

### الخطوة 5: قائمة التحقق بعد النشر

#### 5.1 التحقق من النشر

- ✅ الموقع يعمل بشكل صحيح
- ✅ اللغتان الإنجليزية والعربية تعملان
- ✅ تخطيط RTL يعرض بشكل صحيح
- ✅ المصادقة تعمل (التسجيل/تسجيل الدخول)
- ✅ اتصالات قاعدة البيانات ناجحة
- ✅ جميع الصفحات قابلة للوصول
- ✅ التصميم المتجاوب على الهاتف/الجهاز اللوحي/سطح المكتب

#### 5.2 اختبار الأداء

شغل تدقيق Lighthouse:

```bash
npm install -g lighthouse
lighthouse https://your-domain.com --view
```

الدرجات المستهدفة:
- الأداء: 90+
- الإتاحة: 100
- أفضل الممارسات: 100
- SEO: 90+

### الخطوة 6: إعداد المراقبة

#### 6.1 Vercel Analytics (إذا كنت تستخدم Vercel)

مفعّل تلقائياً.

#### 6.2 Supabase Analytics

متوفر في Supabase Dashboard → Reports

### الخطوة 7: استراتيجية النسخ الاحتياطي

#### 7.1 نسخ احتياطية لقاعدة البيانات

يوفر Supabase:
- نسخ احتياطية يومية تلقائية (خطة Pro)
- استرجاع نقطي في الوقت (خطة Pro)

نسخ احتياطي يدوي:

```bash
# باستخدام Supabase CLI
supabase db dump -f backup.sql
```

#### 7.2 نسخ احتياطية للكود

تأكد من أن الكود الخاص بك:
- مدفوع إلى GitHub
- موسوم بأرقام النسخ
- محفوظ بانتظام

### استكشاف الأخطاء

#### المشكلة: فشل البناء

**الحل:**
```bash
# امسح الذاكرة المؤقتة وأعد البناء
rm -rf .next node_modules
npm install
npm run build
```

#### المشكلة: متغيرات البيئة لا تعمل

**الحل:**
- تحقق من تعيين المتغيرات في مزود الاستضافة
- تأكد من أن أسماء المتغيرات تبدأ بـ \`NEXT_PUBLIC_\`
- أعد النشر بعد إضافة المتغيرات

#### المشكلة: فشل اتصال قاعدة البيانات

**الحل:**
- تحقق من أن مشروع Supabase نشط
- تحقق من صحة بيانات الاعتماد
- تحقق من أن سياسات RLS لا تمنع الوصول

#### المشكلة: المصادقة لا تعمل

**الحل:**
- تحقق من أن Site URL في Supabase يطابق عنوان URL للنشر
- تحقق من أن Redirect URLs تتضمن نطاقك
- تأكد من تكوين قوالب البريد الإلكتروني

### الصيانة

#### المهام الدورية

**أسبوعياً:**
- تحقق من سجلات الأخطاء
- راقب مقاييس الأداء
- راجع تعليقات المستخدمين

**شهرياً:**
- حدث التبعيات
- راجع الاستشارات الأمنية
- دقق أداء قاعدة البيانات

**ربع سنوياً:**
- تدقيق أمني كامل
- تحسين الأداء
- مراجعة الميزات

### اعتبارات التوسع

#### قاعدة البيانات

- Supabase يوسع تلقائياً نسخ القراءة
- فكر في ترقية الخطة للمزيد من الموارد
- نفذ التخزين المؤقت للاستعلامات المتكررة

#### التطبيق

- Vercel يتوسع تلقائياً
- CDN يتعامل مع الأصول الثابتة
- نفذ تحديد المعدل إذا لزم الأمر

### الدعم

لمشاكل النشر:
- البريد الإلكتروني: support@waqib.com
- الوثائق: https://docs.waqib.com
- GitHub Issues: https://github.com/waqib/platform/issues

---

<div align="center">

**WAQIB Platform - Built with Excellence**
**منصة واقب - مبنية بتميز**

</div>
