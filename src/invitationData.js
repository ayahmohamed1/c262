/**
 * =========================================================================
 * ملف بيانات وتفاصيل دعوة الزفاف
 * INVITATION CONFIGURATION FILE
 * =========================================================================
 * يمكنك تغيير أي صورة بكل سهولة إما:
 * 1) استبدال ملف الصورة مباشرة في مجلد public (مثل: couple.jpg أو gallery1.jpg أو gallery_sunset.jpg)
 * 2) أو تعديل المسار هنا في هذا الملف مباشرة.
 * =========================================================================
 */

export const INVITATION_DATA = {
  // =========================================================================
  // 📸 قسم الصور (جميع الصور موجودة في مجلد public ويمكن استبدالها وتغييرها بسهولة)
  // =========================================================================
  images: {
    // 1. صورة العروسين الرئيسية (الصورة 1 في معرض الصور)
    couple: "/couple.jpg",

    // 2. صور معرض الصور
    gallery1: "/gallery1.jpg",
    gallery2: "/gallery_sunset.jpg",

    // 3. صورة الأطفال في أسفل الدعوة
    children: "/children.png",

    // 4. صورة الظرف الملكي (شاشة البداية)
    envelope: "/envelope.png",

    // 5. صورة الستارة المخملية (أعلى البطاقة)
    curtain: "/curtain.png",

    // 6. صورة باقة الورد (أعلى اليمين)
    bouquet: "/bouquet.png",

    // 7. صورة الحمامة الطائرة
    dove: "/dove.png",
  },

  // ترويسة الغلاف والظرف
  envelopeHeader: "We're getting married",

  // الاسمان بالخط الإنجليزي المائل (مثل الصورة المرجعية تماماً)
  scriptNames: "Alaa & Mayar",

  // ترويسة الدعوة
  headerTitleEn: "THE WEDDING OF OUR CHILDREN",
  headerTitleAr: "حفل زفاف مبارك",

  // بيانات العريس
  groom: {
    name: "Alaa",
    nameAr: "علاء",
    subtitle: "GROOM"
  },

  // بيانات العروس
  bride: {
    name: "Mayar",
    nameAr: "ميار",
    subtitle: "BRIDE"
  },

  // عبارة الدعوة الترحيبية بالإنجليزية
  welcomeMessage: "We would love to have you with us as we celebrate the beginning of our forever.",

  // معرض الصور (صورتان مع العنوان PHOTO GALLERY)
  gallery: {
    title: "PHOTO GALLERY",
    photos: [
      { id: 1, src: "/gallery1.jpg", alt: "صورة العروسين" },
      { id: 2, src: "/gallery_sunset.jpg", alt: "لحظات رومانسية عند الغروب" },
    ],
    photoMainPortrait: "/gallery1.jpg",
  },

  // تفاصيل الموعد والوقت (العد التنازلي)
  schedule: {
    headingEn: "THE WEDDING CELEBRATION WILL TAKE PLACE AT:",
    timeDisplay: "8:00 PM",
    dateDayName: "THURSDAY",
    dateDayNameAr: "الخميس",
    dateDayNumber: "24",
    dateMonthYear: "DECEMBER 2026",
    dateMonthYearAr: "ديسمبر ٢٠٢٦",
    // تاريخ ووقت الحفل لحساب العد التنازلي: 24 ديسمبر 2026 الساعة 8:00 مساءً
    targetDateTime: "2026-12-24T20:00:00"
  },

  // تفاصيل المكان وخريطة Google Maps
  location: {
    title: "LOCATION",
    venueName: "New Down Town Halls",
    hotelName: "Velora Wedding Hall",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Velora+Wedding+Hall+New+Down+Town+Halls",
    mapEmbedIframe: "https://maps.google.com/maps?q=Velora+Wedding+Hall+New+Down+Town+Halls&t=&z=15&ie=UTF8&iwloc=&output=embed"
  },

  // تأكيد الحضور ورسائل التهنئة للعروسين (RSVP)
  rsvp: {
    title: "RSVP",
    subtitle: "PLEASE CONFIRM YOUR ATTENDANCE",
    namePlaceholder: "Name",
    messagePlaceholder: "Leave a message for Alaa & Mayar...",
    submitText: "SEND RSVP",
    successHeading: "THANK YOU!",
    successMessage: "Your message has been received with love for Alaa & Mayar ❤️"
  },

  // مسار ملف الموسيقى الرومانسية
  audioTrack: "/song.mp3"
};

