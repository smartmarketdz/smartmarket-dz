/* SmartMarket DZ — ملف الإعداد (عدّله مرة واحدة ثم أعد رفع المجلد)
   اتركه كما هو للعمل بالوضع التجريبي (نصوص جاهزة بلا ذكاء اصطناعي).
   لتفعيل Gemini: أنشئ مشروع Firebase، فعّل Firebase AI Logic، سجّل تطبيق ويب
   وانسخ القيم هنا. */
window.SMDZ_CONFIG = {
  firebase: {
    apiKey: "AIzaSyAsxEzzy3A2POclAn_P4LRe6p1tsjSv7xI",
    authDomain: "smartmarket-dz.firebaseapp.com",
    projectId: "smartmarket-dz",
    storageBucket: "smartmarket-dz.firebasestorage.app",
    messagingSenderId: "565313610204",
    appId: "1:565313610204:web:5e4ac7bb7d3a60d7586f19"
  },
  model: "gemini-3.8-flash",   // اسم النموذج كما في وثيقة البنية التقنية؛ غيّره إذا اختلف في Firebase
  recaptchaSiteKey: "",         // App Check (reCAPTCHA v3) — اختياري ومُوصى به
  sdkVersion: "12.6.0",
  timeoutMs: 12000,                          // أقصى مدة لكل طلب؛ بعدها تظهر النتيجة الجاهزة فوراً
  thinkingConfig: { thinkingBudget: 0 }      // يمنع «التفكير» الطويل لتسريع الرد؛ إن رفضه النموذج يُتجاهل تلقائياً
};