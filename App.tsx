import React, { useState, useEffect, useRef } from 'react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Link, 
  useNavigate, 
  useLocation,
  useParams
} from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  BookOpen, 
  MessageCircle, 
  Facebook, 
  Instagram, 
  Mail, 
  Phone, 
  ArrowRight, 
  Plus, 
  Trash2, 
  Edit, 
  LogOut,
  ChevronRight,
  X,
  Settings,
  Globe,
  Briefcase,
  GraduationCap,
  LayoutDashboard,
  FileText,
  Share2,
  Image as ImageIcon,
  Upload,
  Download,
  Check,
  ExternalLink,
  Code,
  Terminal,
  Cpu
} from 'lucide-react';
import { Founder, Category, Blog, SocialLink, Media } from './types';
import { 
  fetchFounder, 
  fetchCategories, 
  fetchBlogs, 
  fetchSocials, 
  checkAuth, 
  fetchMedia, 
  uploadMedia, 
  deleteMedia,
  sendContactMessage,
  fetchMessages
} from './services/api';

// --- Languages & Translations ---

const LANGUAGES = [
  { code: 'bn', name: 'বাংলা', flag: '🇧🇩' },
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
  { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
];

const TRANSLATIONS: Record<string, Record<string, string>> = {
  bn: {
    home: 'হোম',
    about: 'সম্পর্কে',
    contact: 'যোগাযোগ',
    admin: 'অ্যাডমিন',
    login_email: 'ইমেইল দিয়ে লগইন করুন',
    login_fb: 'ফেসবুক দিয়ে লগইন করুন',
    full_name: 'পুরো নাম',
    profession: 'পেশা',
    category_interest: 'বিভাগ / আগ্রহ',
    your_message: 'আপনার বার্তা',
    submit_inquiry: 'বার্তা পাঠান',
    sending: 'পাঠানো হচ্ছে...',
    message_received: 'বার্তা গ্রহণ করা হয়েছে',
    message_sent_desc: 'আপনার বার্তা abdullahalhadi325@gmail.com এ পাঠানো হয়েছে। আমি শীঘ্রই উত্তর দেব।',
    send_another: 'আরেকটি পাঠান',
    read_more: 'আরও পড়ুন',
    latest_blogs: 'সাম্প্রতিক ব্লগ',
    categories: 'বিভাগসমূহ',
    founder_profile: 'প্রতিষ্ঠাতা প্রোফাইল',
    secure_comm: 'নিরাপদ যোগাযোগের জন্য, আপনার পছন্দের অ্যাকাউন্ট দিয়ে লগইন করুন।',
    all_rights: 'সর্বস্বত্ব সংরক্ষিত। সুক্ষ্মতার সাথে নির্মিত।',
    search_blogs: 'ব্লগ খুঁজুন...',
    no_blogs: 'কোন ব্লগ পাওয়া যায়নি',
    logout: 'লগআউট',
    save_changes: 'সব পরিবর্তন সংরক্ষণ করুন',
    messages: 'বার্তাসমূহ',
    media_library: 'মিডিয়া লাইব্রেরি',
    upload_image: 'ছবি আপলোড করুন',
    select_image: 'ছবি নির্বাচন করুন',
    download_project: 'প্রজেক্ট ডাউনলোড করুন',
    title: 'শিরোনাম',
    professional_titles: 'পেশাগত পদবী',
    education: 'শিক্ষা',
    detailed_bio: 'বিস্তারিত জীবনী',
    profile_image_asset: 'প্রোফাইল ছবি',
    manage_expertise: 'আপনার দক্ষতার ক্ষেত্রগুলো পরিচালনা করুন',
    add_new_category: 'নতুন বিভাগ যোগ করুন',
    cover_asset: 'কভার ছবি',
    short_description: 'সংক্ষিপ্ত বর্ণনা',
    articles: 'নিবন্ধসমূহ',
    share_thoughts_tutorials: 'আপনার চিন্তা ও টিউটোরিয়াল শেয়ার করুন',
    create_new_post: 'নতুন পোস্ট তৈরি করুন',
    feature_image: 'ফিচার ইমেজ',
    founder: 'প্রতিষ্ঠাতা',
    manage_visual_assets: 'আপনার ভিজ্যুয়াল অ্যাসেট পরিচালনা করুন',
    upload_new_asset: 'নতুন অ্যাসেট আপলোড করুন',
    social_links: 'সোশ্যাল লিঙ্কসমূহ',
    control_center: 'কন্ট্রোল সেন্টার',
    management_dashboard: 'ম্যানেজমেন্ট ড্যাশবোর্ড',
    view_site: 'সাইট দেখুন',
    admin_portal: 'অ্যাডমিন পোর্টাল',
    secure_access: 'আপনার ডিজিটাল ওয়ার্কস্পেসে নিরাপদ প্রবেশ',
    username: 'ব্যবহারকারীর নাম',
    password: 'পাসওয়ার্ড',
    authenticate: 'প্রবেশ করুন',
    return_to_site: 'সাইটে ফিরে যান',
    update_global_profile: 'গ্লোবাল প্রোফাইল আপডেট করুন',
  },
  en: {
    home: 'Home',
    about: 'About',
    contact: 'Contact',
    admin: 'Admin',
    login_email: 'Login via Email',
    login_fb: 'Login via Facebook',
    full_name: 'Full Name',
    profession: 'Profession',
    category_interest: 'Category / Interest',
    your_message: 'Your Message',
    submit_inquiry: 'Submit Inquiry',
    sending: 'Sending...',
    message_received: 'Message Received',
    message_sent_desc: 'Your inquiry has been sent to abdullahalhadi325@gmail.com. I\'ll respond shortly.',
    send_another: 'Send another',
    read_more: 'Read More',
    latest_blogs: 'Latest Blogs',
    categories: 'Categories',
    founder_profile: 'Founder Profile',
    secure_comm: 'To ensure a secure communication, please login with your preferred account.',
    all_rights: 'All rights reserved. Built with Precision.',
    search_blogs: 'Search blogs...',
    no_blogs: 'No blogs found',
    logout: 'Logout',
    save_changes: 'Save All Changes',
    messages: 'Messages',
    media_library: 'Media Library',
    upload_image: 'Upload Image',
    select_image: 'Select Image',
    download_project: 'Download Project',
    title: 'Title',
    professional_titles: 'Professional Titles',
    education: 'Education',
    detailed_bio: 'Detailed Bio',
    profile_image_asset: 'Profile Image Asset',
    manage_expertise: 'Manage your areas of expertise',
    add_new_category: 'Add New Category',
    cover_asset: 'Cover Asset',
    short_description: 'Short Description',
    articles: 'Articles',
    share_thoughts_tutorials: 'Share your thoughts and tutorials',
    create_new_post: 'Create New Post',
    feature_image: 'Feature Image',
    founder: 'Founder',
    manage_visual_assets: 'Manage your visual assets',
    upload_new_asset: 'Upload New Asset',
    social_links: 'Social Links',
    control_center: 'Control Center',
    management_dashboard: 'Management Dashboard',
    view_site: 'View Site',
    admin_portal: 'Admin Portal',
    secure_access: 'Secure access to your digital workspace',
    username: 'Username',
    password: 'Password',
    authenticate: 'Authenticate',
    return_to_site: 'Return to Site',
    update_global_profile: 'Update Global Profile',
  },
  ar: {
    home: 'الرئيسية',
    about: 'حول',
    contact: 'اتصل بنا',
    admin: 'المسؤول',
    login_email: 'تسجيل الدخول عبر البريد الإلكتروني',
    login_fb: 'تسجيل الدخول عبر فيسبوك',
    full_name: 'الاسم الكامل',
    profession: 'المهنة',
    category_interest: 'الفئة / الاهتمام',
    your_message: 'رسالتك',
    submit_inquiry: 'إرسال الاستفسار',
    sending: 'جاري الإرسال...',
    message_received: 'تم استلام الرسالة',
    message_sent_desc: 'تم إرسال استفسارك إلى abdullahalhadi325@gmail.com. سأرد قريباً.',
    send_another: 'إرسال آخر',
    read_more: 'اقرأ أكثر',
    latest_blogs: 'أحدث المدونات',
    categories: 'الفئات',
    founder_profile: 'ملف المؤسس',
    secure_comm: 'لضمان اتصال آمن، يرجى تسجيل الدخول بحسابك المفضل.',
    all_rights: 'كل الحقوق محفوظة. بني بدقة.',
    search_blogs: 'البحث في المدونات...',
    no_blogs: 'لم يتم العثور على مدونات',
    logout: 'تسجيل الخروج',
    save_changes: 'حفظ جميع التغييرات',
    messages: 'الرسائل',
    media_library: 'مكتبة الوسائط',
    upload_image: 'تحميل صورة',
    select_image: 'اختر صورة',
  },
  hi: {
    home: 'होम',
    about: 'के बारे में',
    contact: 'संपর্ক करें',
    admin: 'एडमिन',
    login_email: 'ईमेल के माध्यम से लॉगिन करें',
    login_fb: 'फेसबुक के माध्यम से लॉगिन करें',
    full_name: 'पूरा नाम',
    profession: 'पेशा',
    category_interest: 'श्रेणी / रुचि',
    your_message: 'आपका संदेश',
    submit_inquiry: 'पूछताछ सबमिट करें',
    sending: 'भेजा जा रहा है...',
    message_received: 'संदेश प्राप्त हुआ',
    message_sent_desc: 'आपकी पूछताछ abdullahalhadi325@gmail.com पर भेज दी गई है। मैं जल्द ही जवाब दूंगा।',
    send_another: 'एक और भेजें',
    read_more: 'और पढ़ें',
    latest_blogs: 'नवीनतम ब्लॉग',
    categories: 'श्रेणियाँ',
    founder_profile: 'संस्थापक प्रोफ़ाइल',
    secure_comm: 'सुरक्षित संचार सुनिश्चित करने के लिए, कृपया अपने पसंदीदा खाते से लॉगिन करें।',
    all_rights: 'सर्वाधिकार सुरक्षित। सटीकता के साथ निर्मित।',
    search_blogs: 'ब्लॉग खोजें...',
    no_blogs: 'कोई ब्लॉग नहीं मिला',
    logout: 'लॉगआउट',
    save_changes: 'सभी परिवर्तन सहेजें',
    messages: 'संदेश',
    media_library: 'मीडिया लाइब्रेरी',
    upload_image: 'छवि अपलोड करें',
    select_image: 'छवि चुनें',
  },
  ta: {
    home: 'முகப்பு',
    about: 'பற்றி',
    contact: 'தொடர்பு',
    admin: 'நிர்வாகி',
    login_email: 'மின்னஞ்சல் மூலம் உள்நுழைக',
    login_fb: 'பேஸ்புக் மூலம் உள்நுழைக',
    full_name: 'முழு பெயர்',
    profession: 'தொழில்',
    category_interest: 'வகை / ஆர்வம்',
    your_message: 'உங்கள் செய்தி',
    submit_inquiry: 'விசாரணையைச் சமர்ப்பிக்கவும்',
    sending: 'அனுப்பப்படுகிறது...',
    message_received: 'செய்தி பெறப்பட்டது',
    message_sent_desc: 'உங்கள் விசாரணை abdullahalhadi325@gmail.com க்கு அனுப்பப்பட்டுள்ளது. நான் விரைவில் பதிலளிப்பேன்.',
    send_another: 'இன்னொன்றை அனுப்பு',
    read_more: 'மேலும் படிக்க',
    latest_blogs: 'சமீபத்திய வலைப்பதிவுகள்',
    categories: 'வகைகள்',
    founder_profile: 'நிறுவனர் சுயவிவரம்',
    secure_comm: 'பாதுகாப்பான தொடர்பை உறுதிப்படுத்த, உங்களுக்கு விருப்பமான கணக்கைக் கொண்டு உள்நுழையவும்.',
    all_rights: 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை. துல்லியத்துடன் கட்டப்பட்டது.',
    search_blogs: 'வலைப்பதிவுகளைத் தேடுங்கள்...',
    no_blogs: 'வலைப்பதிவுகள் எதுவும் இல்லை',
    logout: 'வெளியேறு',
    save_changes: 'அனைத்து மாற்றங்களையும் சேமிக்கவும்',
    messages: 'செய்திகள்',
    media_library: 'ஊடக நூலகம்',
    upload_image: 'படத்தைப் பதிவேற்றவும்',
    select_image: 'படத்தைத் தேர்ந்தெடுக்கவும்',
  },
  zh: {
    home: '首页',
    about: '关于',
    contact: '联系',
    admin: '管理员',
    login_email: '通过邮箱登录',
    login_fb: '通过脸书登录',
    full_name: '全名',
    profession: '职业',
    category_interest: '类别 / 兴趣',
    your_message: '您的留言',
    submit_inquiry: '提交咨询',
    sending: '发送中...',
    message_received: '收到留言',
    message_sent_desc: '您的咨询已发送至 abdullahalhadi325@gmail.com。我会尽快回复。',
    send_another: '发送另一条',
    read_more: '阅读更多',
    latest_blogs: '最新博客',
    categories: '类别',
    founder_profile: '创始人简介',
    secure_comm: '为确保安全通信，请使用您首选的帐户登录。',
    all_rights: '版权所有。精工细作。',
    search_blogs: '搜索博客...',
    no_blogs: '未找到博客',
    logout: '退出登录',
    save_changes: '保存所有更改',
    messages: '消息',
    media_library: '媒体库',
    upload_image: '上传图片',
    select_image: '选择图片',
  },
  es: {
    home: 'Inicio',
    about: 'Acerca de',
    contact: 'Contacto',
    admin: 'Admin',
    login_email: 'Iniciar sesión por Email',
    login_fb: 'Iniciar sesión por Facebook',
    full_name: 'Nombre Completo',
    profession: 'Profesión',
    category_interest: 'Categoría / Interés',
    your_message: 'Tu Mensaje',
    submit_inquiry: 'Enviar Consulta',
    sending: 'Enviando...',
    message_received: 'Mensaje Recibido',
    message_sent_desc: 'Tu consulta ha sido enviada a abdullahalhadi325@gmail.com. Responderé pronto.',
    send_another: 'Enviar otro',
    read_more: 'Leer más',
    latest_blogs: 'Últimos Blogs',
    categories: 'Categorías',
    founder_profile: 'Perfil del Fundador',
    secure_comm: 'Para garantizar una comunicación segura, inicia sesión con tu cuenta preferida.',
    all_rights: 'Todos los derechos reservados. Construido con Precisión.',
    search_blogs: 'Buscar blogs...',
    no_blogs: 'No se encontraron blogs',
    logout: 'Cerrar sesión',
    save_changes: 'Guardar todos los cambios',
    messages: 'Mensajes',
    media_library: 'Biblioteca de Medios',
    upload_image: 'Subir Imagen',
    select_image: 'Seleccionar Imagen',
  },
  fr: {
    home: 'Accueil',
    about: 'À propos',
    contact: 'Contact',
    admin: 'Admin',
    login_email: 'Connexion via Email',
    login_fb: 'Connexion via Facebook',
    full_name: 'Nom complet',
    profession: 'Profession',
    category_interest: 'Catégorie / Intérêt',
    your_message: 'Votre message',
    submit_inquiry: 'Envoyer la demande',
    sending: 'Envoi en cours...',
    message_received: 'Message reçu',
    message_sent_desc: 'Votre demande a été envoyée à abdullahalhadi325@gmail.com. Je répondrai sous peu.',
    send_another: 'Envoyer un autre',
    read_more: 'Lire la suite',
    latest_blogs: 'Derniers blogs',
    categories: 'Catégories',
    founder_profile: 'Profil du fondateur',
    secure_comm: 'Pour garantir une communication sécurisée, veuillez vous connecter avec votre compte préféré.',
    all_rights: 'Tous droits réservés. Construit avec précision.',
    search_blogs: 'Rechercher des blogs...',
    no_blogs: 'Aucun blog trouvé',
    logout: 'Déconnexion',
    save_changes: 'Enregistrer les modifications',
    messages: 'Messages',
    media_library: 'Médiathèque',
    upload_image: 'Télécharger une image',
    select_image: 'Sélectionner une image',
  },
  de: {
    home: 'Startseite',
    about: 'Über uns',
    contact: 'Kontakt',
    admin: 'Admin',
    login_email: 'Anmeldung per E-Mail',
    login_fb: 'Anmeldung per Facebook',
    full_name: 'Vollständiger Name',
    profession: 'Beruf',
    category_interest: 'Kategorie / Interesse',
    your_message: 'Ihre Nachricht',
    submit_inquiry: 'Anfrage senden',
    sending: 'Wird gesendet...',
    message_received: 'Nachricht erhalten',
    message_sent_desc: 'Ihre Anfrage wurde an abdullahalhadi325@gmail.com gesendet. Ich werde in Kürze antworten.',
    send_another: 'Noch eine senden',
    read_more: 'Weiterlesen',
    latest_blogs: 'Neueste Blogs',
    categories: 'Kategorien',
    founder_profile: 'Gründerprofil',
    secure_comm: 'Um eine sichere Kommunikation zu gewährleisten, melden Sie sich bitte mit Ihrem bevorzugten Konto an.',
    all_rights: 'Alle Rechte vorbehalten. Mit Präzision gebaut.',
    search_blogs: 'Blogs suchen...',
    no_blogs: 'Keine Blogs gefunden',
    logout: 'Abmelden',
    save_changes: 'Alle Änderungen speichern',
    messages: 'Nachrichten',
    media_library: 'Medienbibliothek',
    upload_image: 'Bild hochladen',
    select_image: 'Bild auswählen',
  },
  ja: {
    home: 'ホーム',
    about: 'について',
    contact: 'お問い合わせ',
    admin: '管理者',
    login_email: 'メールでログイン',
    login_fb: 'Facebookでログイン',
    full_name: 'フルネーム',
    profession: '職業',
    category_interest: 'カテゴリー / 興味',
    your_message: 'メッセージ',
    submit_inquiry: 'お問い合わせを送信',
    sending: '送信中...',
    message_received: 'メッセージを受信しました',
    message_sent_desc: 'お問い合わせは abdullahalhadi325@gmail.com に送信されました。まもなく返信いたします。',
    send_another: '別のメッセージを送信',
    read_more: '続きを読む',
    latest_blogs: '最新のブログ',
    categories: 'カテゴリー',
    founder_profile: '創設者プロフィール',
    secure_comm: '安全な通信を確保するために、お好みのアーカイブでログインしてください。',
    all_rights: '全著作権所有。精密に構築されています。',
    search_blogs: 'ブログを検索...',
    no_blogs: 'ブログが見つかりませんでした',
    logout: 'ログアウト',
    save_changes: 'すべての変更を保存',
    messages: 'メッセージ',
    media_library: 'メディアライブラリ',
    upload_image: '画像をアップロード',
    select_image: '画像を選択',
  },
};

// --- Animation Configs ---
const springTransition = { type: "spring", stiffness: 100, damping: 20 };
const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: springTransition
};

// --- Components ---

const Navbar = ({ lang, setLang, t }: { lang: string, setLang: (l: string) => void, t: (k: string) => string }) => {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [showLangMenu, setShowLangMenu] = useState(false);
  
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl">
      <div className="liquid-glass rounded-3xl px-6 h-16 flex justify-between items-center">
        <Link to="/" className="text-lg font-extrabold tracking-tighter text-slate-900 flex items-center gap-2 group">
          <div className="w-9 h-9 bg-slate-900 rounded-xl flex items-center justify-center text-white text-xs group-hover:rotate-12 transition-transform duration-500">AH</div>
          <span className="hidden sm:inline font-display">Abdullah Al Hadi</span>
        </Link>
        <div className="flex items-center gap-2">
          <div className="hidden md:flex gap-1">
            <Link to="/" className={`nav-item ${isHome ? 'active' : ''}`}>{t('home')}</Link>
            <Link to="/about" className={`nav-item ${location.pathname === '/about' ? 'active' : ''}`}>{t('about')}</Link>
            <a href="#contact" className="nav-item">{t('contact')}</a>
          </div>

          <div className="h-6 w-px bg-slate-200 mx-2 hidden md:block"></div>

          {/* Language Switcher */}
          <div className="relative">
            <button 
              onClick={() => setShowLangMenu(!showLangMenu)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-slate-100 transition-colors text-xs font-bold text-slate-600"
            >
              <Globe size={14} />
              <span className="uppercase">{lang}</span>
            </button>

            <AnimatePresence>
              {showLangMenu && (
                <>
                  <div className="fixed inset-0" onClick={() => setShowLangMenu(false)}></div>
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50 overflow-hidden"
                  >
                    <div className="max-h-64 overflow-y-auto custom-scrollbar">
                      {LANGUAGES.map(l => (
                        <button
                          key={l.code}
                          onClick={() => {
                            setLang(l.code);
                            setShowLangMenu(false);
                          }}
                          className={`w-full flex items-center gap-3 px-4 py-2.5 text-left text-xs font-medium transition-colors hover:bg-slate-50 ${lang === l.code ? 'text-indigo-600 bg-indigo-50/50' : 'text-slate-600'}`}
                        >
                          <span className="text-base">{l.flag}</span>
                          <span>{l.name}</span>
                          {lang === l.code && <Check size={12} className="ml-auto" />}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </nav>
  );
};

const Footer = ({ t }: { t: (k: string) => string }) => {
  const navigate = useNavigate();
  
  const handleAdminDoubleClick = (e: React.MouseEvent) => {
    if (e.detail === 2) {
      navigate('/admin');
    }
  };

  return (
    <footer className="bg-white border-t border-slate-100 py-12">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em]">
          <p>© 2026 Abdullah Al Hadi. {t('all_rights')}</p>
          <div className="flex items-center gap-8">
            <button 
              onDoubleClick={handleAdminDoubleClick}
              className="hover:text-slate-900 transition-colors cursor-default select-none font-bold"
            >
              {t('admin')}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

const ContactForm = ({ socials, t }: { socials: SocialLink[], t: (k: string) => string }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginMethod, setLoginMethod] = useState<'email' | 'facebook' | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    profession: '',
    category: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleLogin = (method: 'email' | 'facebook') => {
    setLoginMethod(method);
    setIsLoggedIn(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await sendContactMessage(formData);
      setIsSent(true);
      setFormData({ name: '', profession: '', category: '', message: '' });
    } catch (err) {
      alert('Failed to send message');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12 space-y-3">
          <h2 className="text-3xl font-bold font-display text-slate-900">{t('contact')}</h2>
          <p className="text-slate-500 text-sm font-medium">I'm always open to discussing new projects or creative ideas.</p>
        </div>

        <div className="bg-slate-50 rounded-3xl border border-slate-100 overflow-hidden">
          {!isLoggedIn ? (
            <div className="p-10 text-center space-y-6">
              <p className="text-slate-500 text-sm font-medium">{t('secure_comm')}</p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button onClick={() => handleLogin('email')} className="btn-glass bg-white flex items-center gap-2 py-3 px-8">
                  <Mail size={18} /> {t('login_email')}
                </button>
                <button onClick={() => handleLogin('facebook')} className="btn-glass bg-white flex items-center gap-2 text-blue-600 py-3 px-8">
                  <Facebook size={18} /> {t('login_fb')}
                </button>
              </div>
            </div>
          ) : (
            <div className="p-10">
              {isSent ? (
                <div className="text-center py-6 space-y-4">
                  <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                    <Check size={24} />
                  </div>
                  <h3 className="text-xl font-bold font-display">{t('message_received')}</h3>
                  <p className="text-slate-500 text-sm">{t('message_sent_desc')}</p>
                  <button onClick={() => setIsSent(false)} className="btn-glass mx-auto py-2 px-6 text-xs">{t('send_another')}</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">{t('full_name')}</label>
                      <input 
                        required
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                        placeholder="e.g. Abdullah Al Hadi" 
                        className="input-glass bg-white" 
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">{t('profession')}</label>
                      <input 
                        required
                        value={formData.profession}
                        onChange={e => setFormData({...formData, profession: e.target.value})}
                        placeholder="e.g. Software Engineer" 
                        className="input-glass bg-white" 
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">{t('category_interest')}</label>
                    <input 
                      required
                      value={formData.category}
                      onChange={e => setFormData({...formData, category: e.target.value})}
                      placeholder="e.g. Web Development Inquiry" 
                      className="input-glass bg-white" 
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">{t('your_message')}</label>
                    <textarea 
                      required
                      value={formData.message}
                      onChange={e => setFormData({...formData, message: e.target.value})}
                      placeholder="How can I help you?" 
                      className="input-glass bg-white h-32 resize-none" 
                    />
                  </div>
                  <button type="submit" disabled={isSubmitting} className="btn-premium w-full py-3.5 text-sm">
                    {isSubmitting ? t('sending') : t('submit_inquiry')}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>

        <div className="mt-12 flex justify-center gap-6">
          {socials.map(social => (
            <a 
              key={social.id}
              href={social.platform === 'Phone' ? `tel:${social.value}` : social.value}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-slate-50 text-slate-500 rounded-lg flex items-center justify-center hover:bg-slate-900 hover:text-white transition-all border border-slate-100"
              title={social.platform}
            >
              {social.icon === 'phone' && <Phone size={18} />}
              {social.icon === 'message-circle' && <MessageCircle size={18} />}
              {social.icon === 'facebook' && <Facebook size={18} />}
              {social.icon === 'instagram' && <Instagram size={18} />}
              {social.icon === 'mail' && <Mail size={18} />}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Media Picker Component ---

const MediaPicker = ({ 
  media, 
  onSelect, 
  currentUrl, 
  onRefresh 
}: { 
  media: Media[], 
  onSelect: (url: string) => void, 
  currentUrl?: string,
  onRefresh: () => void
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploading(true);
      try {
        const newMedia = await uploadMedia(file);
        onSelect(newMedia.url);
        onRefresh();
        setIsOpen(false);
      } catch (err) {
        alert('Upload failed');
      } finally {
        setUploading(false);
      }
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-4">
        {currentUrl && (
          <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-slate-100 shadow-sm">
            <img src={currentUrl} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        )}
        <button 
          type="button"
          onClick={() => setIsOpen(true)}
          className="btn-glass text-xs py-2.5"
        >
          <ImageIcon size={16} /> {currentUrl ? 'Change Asset' : 'Select Asset'}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-xl">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={springTransition}
              className="bg-white/90 backdrop-blur-2xl rounded-[2.5rem] shadow-2xl w-full max-w-5xl max-h-[85vh] flex flex-col overflow-hidden border border-white/50"
            >
              <div className="p-8 border-b border-slate-100 flex justify-between items-center">
                <div>
                  <h3 className="text-2xl font-bold font-display">Media Library</h3>
                  <p className="text-sm text-slate-500">Manage your visual assets</p>
                </div>
                <div className="flex gap-3">
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleUpload} 
                    className="hidden" 
                    accept="image/*"
                  />
                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
                    className="btn-premium text-xs py-2.5"
                  >
                    <Upload size={16} /> {uploading ? 'Uploading...' : 'Upload New'}
                  </button>
                  <button onClick={() => setIsOpen(false)} className="p-3 hover:bg-slate-100 rounded-2xl transition-colors">
                    <X size={24} />
                  </button>
                </div>
              </div>
              
              <div className="flex-1 overflow-y-auto p-8">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                  {media.map(item => (
                    <motion.div 
                      key={item.id} 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        onSelect(item.url);
                        setIsOpen(false);
                      }}
                      className={`relative aspect-square rounded-3xl overflow-hidden border-4 cursor-pointer transition-all ${currentUrl === item.url ? 'border-indigo-600 ring-8 ring-indigo-600/10' : 'border-white shadow-sm hover:shadow-xl'}`}
                    >
                      <img src={item.url} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      {currentUrl === item.url && (
                        <div className="absolute inset-0 bg-indigo-600/20 flex items-center justify-center">
                          <div className="bg-white text-indigo-600 p-2 rounded-full shadow-lg">
                            <Check size={20} />
                          </div>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Page Views ---

const HomePage = ({ founder, categories, blogs, socials, t }: { founder: Founder | null, categories: Category[], blogs: Blog[], socials: SocialLink[], t: (k: string) => string }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="space-y-32"
    >
      {/* Hero */}
      <section className="pt-40 pb-20 overflow-hidden relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-400/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400/10 rounded-full blur-[120px]" />
        </div>
        
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 space-y-8 text-center md:text-left">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-2xl uppercase tracking-widest"
            >
              <div className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse" />
              Available for collaborations
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, ...springTransition }}
              className="text-6xl md:text-8xl font-extrabold text-slate-900 tracking-tighter leading-[0.9] font-display"
            >
              Designing <span className="text-indigo-600">Future</span> Solutions.
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, ...springTransition }}
              className="text-xl text-slate-500 max-w-xl leading-relaxed font-medium"
            >
              I'm <span className="text-slate-900 font-bold">{founder?.name}</span>, a multi-disciplinary developer and educator focused on creating high-impact digital experiences.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, ...springTransition }}
              className="flex flex-wrap justify-center md:justify-start gap-5"
            >
              <Link to="/about" className="btn-premium group">
                {t('read_more')} <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a href="#contact" className="btn-glass">
                {t('contact')}
              </a>
            </motion.div>
          </div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, duration: 1, ...springTransition }}
            className="w-72 h-72 md:w-[400px] md:h-[400px] relative"
          >
            <div className="absolute inset-0 bg-indigo-600 rounded-[3rem] rotate-12 opacity-5 blur-2xl" />
            <div className="absolute inset-0 bg-slate-900 rounded-[3rem] -rotate-6 opacity-5" />
            <div className="flex flex-col items-center">
              <img 
                src={founder?.profile_image} 
                alt={founder?.name}
                className="w-full h-full object-cover rounded-[3rem] shadow-2xl relative z-10 border-[12px] border-white"
                referrerPolicy="no-referrer"
              />
              <div className="mt-8 text-center relative z-20">
                <h3 className="text-3xl font-bold text-slate-900 font-display">{founder?.name}</h3>
                <p className="text-indigo-600 font-bold uppercase tracking-widest text-sm mt-2">{founder?.titles}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
          <div className="space-y-4">
            <h2 className="section-heading">{t('categories')}</h2>
            <p className="text-slate-500 font-medium max-w-md">Specialized services and skills developed through years of practice and teaching.</p>
          </div>
          <div className="h-px flex-1 bg-slate-100 hidden md:block mb-6" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, ...springTransition }}
              viewport={{ once: true }}
              className="glass-card group"
            >
              <div className="p-10 space-y-8">
                <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-[1.5rem] flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500 group-hover:rotate-6">
                  {idx % 3 === 0 ? <Terminal size={32} /> : idx % 3 === 1 ? <Code size={32} /> : <Cpu size={32} />}
                </div>
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold font-display">{cat.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed font-medium">
                    {cat.description}
                  </p>
                </div>
                <Link 
                  to={`/category/${cat.id}`}
                  className="inline-flex items-center gap-2 text-indigo-600 text-sm font-bold group/link"
                >
                  {t('read_more')} <ChevronRight size={18} className="group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Blogs */}
      <section className="bg-slate-900 py-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500 rounded-full blur-[150px]" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500 rounded-full blur-[150px]" />
        </div>
        
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="flex justify-between items-end mb-20">
            <div className="space-y-4">
              <h2 className="section-heading text-white">{t('latest_blogs')}</h2>
              <p className="text-slate-400 font-medium">Exploring the intersection of code and creativity.</p>
            </div>
            <Link to="/blog" className="btn-glass bg-white/10 border-white/10 text-white hover:bg-white/20">View All Stories</Link>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {blogs.slice(0, 4).map((blog, idx) => (
              <motion.div
                key={blog.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <Link 
                  to={`/blog/${blog.id}`}
                  className="flex flex-col sm:flex-row bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] overflow-hidden group hover:bg-white/10 transition-all duration-500"
                >
                  {blog.image && (
                    <div className="sm:w-2/5 h-56 sm:h-auto overflow-hidden">
                      <img src={blog.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                    </div>
                  )}
                  <div className="p-8 flex-1 flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-indigo-400">
                          {blog.is_founder_blog ? 'Founder' : categories.find(c => c.id === blog.category_id)?.title || 'General'}
                        </span>
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{new Date(blog.created_at).toLocaleDateString()}</span>
                      </div>
                      <h3 className="text-2xl font-bold text-white font-display group-hover:text-indigo-300 transition-colors leading-tight">{blog.title}</h3>
                      <p className="text-slate-400 text-sm line-clamp-2 font-medium">{blog.content}</p>
                    </div>
                    <div className="pt-6 flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-widest">
                      {t('read_more')} <ArrowRight size={14} />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ContactForm socials={socials} t={t} />
      <Footer t={t} />
    </motion.div>
  );
};

const AboutPage = ({ founder, t }: { founder: Founder | null, t: (k: string) => string }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="max-w-4xl mx-auto px-6 py-40"
    >
      <div className="flex flex-col md:flex-row gap-20 items-center md:items-start mb-24">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={springTransition}
          className="w-64 h-64 md:w-80 md:h-80 relative shrink-0"
        >
          <div className="absolute inset-0 bg-indigo-600 rounded-[3rem] rotate-12 opacity-10 blur-2xl" />
          <img 
            src={founder?.profile_image} 
            className="w-full h-full object-cover rounded-[3rem] shadow-2xl relative z-10 border-[12px] border-white" 
            referrerPolicy="no-referrer" 
          />
        </motion.div>
        <div className="space-y-8 text-center md:text-left">
          <div className="space-y-4">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tighter font-display"
            >
              {founder?.name}
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-2xl text-indigo-600 font-bold font-display"
            >
              {founder?.titles}
            </motion.p>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap justify-center md:justify-start gap-4"
          >
            <div className="flex items-center gap-3 text-slate-600 text-sm font-bold bg-white shadow-sm border border-slate-100 px-5 py-3 rounded-2xl">
              <GraduationCap size={20} className="text-indigo-600" />
              <span>{founder?.education}</span>
            </div>
            <div className="flex items-center gap-3 text-slate-600 text-sm font-bold bg-white shadow-sm border border-slate-100 px-5 py-3 rounded-2xl">
              <Briefcase size={20} className="text-indigo-600" />
              <span>{founder?.profession}</span>
            </div>
          </motion.div>
        </div>
      </div>
      
      <div className="space-y-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <h2 className="text-3xl font-bold text-slate-900 font-display flex items-center gap-4">
            <div className="w-10 h-1 h-px bg-indigo-600 rounded-full" /> {t('founder_profile')}
          </h2>
          <p className="text-slate-500 text-xl leading-relaxed whitespace-pre-wrap font-medium">
            {founder?.about}
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10 space-y-6"
          >
            <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
              <Globe size={28} />
            </div>
            <h3 className="text-2xl font-bold font-display">Philosophy</h3>
            <p className="text-slate-500 leading-relaxed font-medium">
              I believe in building technology that is accessible, efficient, and solves real-world problems. Continuous learning is at the heart of my professional journey.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10 space-y-6"
          >
            <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
              <Settings size={28} />
            </div>
            <h3 className="text-2xl font-bold font-display">Approach</h3>
            <p className="text-slate-500 leading-relaxed font-medium">
              Whether teaching or coding, I focus on clarity and precision. I aim to bridge the gap between complex technical concepts and practical application.
            </p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

const CategoryPage = ({ categories, blogs, t }: { categories: Category[], blogs: Blog[], t: (k: string) => string }) => {
  const { id } = useParams();
  const cat = categories.find(c => c.id === Number(id));
  const catBlogs = blogs.filter(b => b.category_id === Number(id));
  
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="max-w-5xl mx-auto px-6 py-40"
    >
      <div className="mb-24 text-center space-y-6">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-8xl font-extrabold text-slate-900 tracking-tighter font-display"
        >
          {cat?.title}
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium"
        >
          {cat?.description}
        </motion.p>
      </div>
      
      {cat?.cover_image && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-24 rounded-[3rem] overflow-hidden shadow-2xl h-[500px]"
        >
          <img src={cat.cover_image} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </motion.div>
      )}
      
      <div className="prose prose-slate max-w-none mb-32">
        <h2 className="text-3xl font-bold text-slate-900 mb-8 font-display">Overview</h2>
        <p className="text-slate-500 text-xl leading-relaxed whitespace-pre-wrap font-medium">{cat?.content}</p>
      </div>

      {catBlogs.length > 0 && (
        <section className="space-y-12">
          <h2 className="section-heading">Related Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {catBlogs.map((blog, idx) => (
              <motion.div
                key={blog.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <Link to={`/blog/${blog.id}`} className="glass-card p-10 block group">
                  <h3 className="text-2xl font-bold mb-4 font-display group-hover:text-indigo-600 transition-colors">{blog.title}</h3>
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-6">{new Date(blog.created_at).toLocaleDateString()}</p>
                  <p className="text-slate-500 text-base line-clamp-3 font-medium leading-relaxed">{blog.content}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      )}
    </motion.div>
  );
};

const BlogDetailPage = ({ blogs, t }: { blogs: Blog[], t: (k: string) => string }) => {
  const { id } = useParams();
  const blog = blogs.find(b => b.id === Number(id));
  
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="max-w-3xl mx-auto px-6 py-40"
    >
      <article className="space-y-16">
        <header className="text-center space-y-8">
          <div className="flex justify-center gap-4">
            <span className="text-[10px] font-extrabold text-indigo-600 bg-indigo-50 px-4 py-1.5 rounded-full uppercase tracking-[0.2em]">
              {blog?.is_founder_blog ? 'Founder Blog' : 'Technical Article'}
            </span>
            <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-[0.2em] flex items-center gap-2">
              <div className="w-1 h-1 bg-slate-300 rounded-full" />
              {new Date(blog?.created_at || '').toLocaleDateString()}
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-[1.1] tracking-tighter font-display">{blog?.title}</h1>
        </header>
        
        {blog?.image && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-[3rem] overflow-hidden shadow-2xl"
          >
            <img src={blog.image} className="w-full h-auto" referrerPolicy="no-referrer" />
          </motion.div>
        )}
        
        <div className="prose prose-slate max-w-none text-slate-600 text-xl leading-relaxed whitespace-pre-wrap font-medium">
          {blog?.content}
        </div>
      </article>
      
      <div className="mt-32 pt-16 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg">AH</div>
          <div>
            <p className="font-bold text-slate-900 text-lg font-display">Abdullah Al Hadi</p>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Developer & Educator</p>
          </div>
        </div>
        <button className="btn-glass flex items-center gap-3">
          <Share2 size={18} /> Share Article
        </button>
      </div>
    </motion.div>
  );
};

const AdminPanel = ({ 
  founder, 
  categories, 
  blogs, 
  socials, 
  media,
  isAdmin, 
  handleLogin, 
  handleLogout, 
  refreshData,
  t
}: { 
  founder: Founder | null, 
  categories: Category[], 
  blogs: Blog[], 
  socials: SocialLink[],
  media: Media[],
  isAdmin: boolean,
  handleLogin: (e: React.FormEvent<HTMLFormElement>) => void,
  handleLogout: () => void,
  refreshData: () => void,
  t: (k: string) => string
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'categories' | 'blogs' | 'socials' | 'media' | 'messages'>('profile');
  const [editingFounder, setEditingFounder] = useState<Partial<Founder>>({});
  const [messages, setMessages] = useState<any[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSummary, setSaveSummary] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (founder) setEditingFounder(founder);
    if (isAdmin) {
      fetchMessages().then(setMessages);
    }
  }, [founder, isAdmin]);

  const handleSaveAll = async () => {
    setIsSaving(true);
    try {
      // Save founder profile
      await fetch('/api/founder', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingFounder)
      });
      
      setSaveSummary("Profile updated successfully. All changes have been synchronized.");
      refreshData();
      
      setTimeout(() => {
        setSaveSummary(null);
        setActiveTab('profile'); // Stay in admin panel but reset tab
      }, 3000);
    } catch (err) {
      alert('Save failed');
    } finally {
      setIsSaving(false);
    }
  };

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="bg-white/80 backdrop-blur-2xl rounded-[3rem] w-full max-w-md p-12 shadow-2xl border border-white"
        >
          <div className="text-center mb-10">
            <div className="w-20 h-20 bg-slate-900 rounded-[2rem] flex items-center justify-center text-white mx-auto mb-6 shadow-xl rotate-6">
              <Settings size={40} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 font-display">{t('admin_portal')}</h2>
            <p className="text-slate-500 text-sm mt-3 font-medium">{t('secure_access')}</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-widest ml-1">{t('username')}</label>
              <input name="username" type="text" required className="input-glass" placeholder="hadi111" />
            </div>
            <div className="space-y-2">
              <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-widest ml-1">{t('password')}</label>
              <input name="password" type="password" required className="input-glass" placeholder="••••••••" />
            </div>
            <button type="submit" className="btn-premium w-full py-4 text-base mt-4">{t('authenticate')}</button>
            <Link to="/" className="btn-glass w-full py-4 text-base">{t('return_to_site')}</Link>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <nav className="bg-white/80 backdrop-blur-xl border-b border-slate-100 px-8 py-5 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-5">
            <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-white shadow-lg">
              <LayoutDashboard size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 font-display">{t('control_center')}</h1>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{t('management_dashboard')}</p>
            </div>
          </div>
          <div className="flex gap-4">
            <a href="/api/admin/download-project" download className="btn-glass py-2.5 px-5 flex items-center gap-2">
              <Download size={18} /> {t('download_project')}
            </a>
            <Link to="/" className="btn-glass py-2.5 px-5">{t('view_site')}</Link>
            <button onClick={handleLogout} className="btn-premium bg-red-600 hover:bg-red-700 py-2.5 px-5">{t('logout')}</button>
          </div>
        </div>
      </nav>

      <div className="flex-1 flex flex-col lg:flex-row max-w-7xl mx-auto w-full">
        {/* Sidebar */}
        <aside className="w-full lg:w-72 bg-white/50 border-r border-slate-100 p-8 space-y-3">
          <button 
            onClick={() => setActiveTab('profile')}
            className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-sm font-bold transition-all ${activeTab === 'profile' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'text-slate-500 hover:bg-white hover:shadow-sm'}`}
          >
            <User size={20} /> {t('founder_profile')}
          </button>
          <button 
            onClick={() => setActiveTab('categories')}
            className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-sm font-bold transition-all ${activeTab === 'categories' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'text-slate-500 hover:bg-white hover:shadow-sm'}`}
          >
            <Plus size={20} /> {t('categories')}
          </button>
          <button 
            onClick={() => setActiveTab('blogs')}
            className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-sm font-bold transition-all ${activeTab === 'blogs' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'text-slate-500 hover:bg-white hover:shadow-sm'}`}
          >
            <FileText size={20} /> Blogs
          </button>
          <button 
            onClick={() => setActiveTab('media')}
            className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-sm font-bold transition-all ${activeTab === 'media' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'text-slate-500 hover:bg-white hover:shadow-sm'}`}
          >
            <ImageIcon size={20} /> {t('media_library')}
          </button>
          <button 
            onClick={() => setActiveTab('socials')}
            className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-sm font-bold transition-all ${activeTab === 'socials' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'text-slate-500 hover:bg-white hover:shadow-sm'}`}
          >
            <Share2 size={20} /> Social Links
          </button>
          <button 
            onClick={() => setActiveTab('messages')}
            className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-sm font-bold transition-all ${activeTab === 'messages' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'text-slate-500 hover:bg-white hover:shadow-sm'}`}
          >
            <MessageCircle size={20} /> {t('messages')}
          </button>
        </aside>

        {/* Content Area */}
        <main className="flex-1 p-8 lg:p-12 overflow-y-auto max-h-[calc(100vh-80px)]">
          <AnimatePresence mode="wait">
            {activeTab === 'profile' && (
              <motion.div 
                key="profile"
                {...fadeIn}
                className="glass-card p-10 max-w-3xl bg-white border-none"
              >
                <h2 className="text-3xl font-bold mb-10 font-display">{t('founder_profile')}</h2>
                <form className="space-y-8" onSubmit={async (e) => {
                  e.preventDefault();
                  await fetch('/api/founder', {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(editingFounder)
                  });
                  alert('Profile updated');
                  refreshData();
                }}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest ml-1">{t('full_name')}</label>
                      <input 
                        value={editingFounder.name || ''} 
                        onChange={e => setEditingFounder({...editingFounder, name: e.target.value})}
                        className="input-glass" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest ml-1">{t('professional_titles')}</label>
                      <input 
                        value={editingFounder.titles || ''} 
                        onChange={e => setEditingFounder({...editingFounder, titles: e.target.value})}
                        className="input-glass" 
                        placeholder="Developer, Teacher"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest ml-1">{t('education')}</label>
                      <input 
                        value={editingFounder.education || ''} 
                        onChange={e => setEditingFounder({...editingFounder, education: e.target.value})}
                        className="input-glass" 
                        placeholder="BSc in Computer Science"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest ml-1">{t('profession')}</label>
                      <input 
                        value={editingFounder.profession || ''} 
                        onChange={e => setEditingFounder({...editingFounder, profession: e.target.value})}
                        className="input-glass" 
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest ml-1">{t('detailed_bio')}</label>
                    <textarea 
                      value={editingFounder.about || ''} 
                      onChange={e => setEditingFounder({...editingFounder, about: e.target.value})}
                      className="input-glass h-48 resize-none" 
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest ml-1">{t('profile_image_asset')}</label>
                    <MediaPicker 
                      media={media} 
                      currentUrl={editingFounder.profile_image} 
                      onSelect={url => setEditingFounder({...editingFounder, profile_image: url})}
                      onRefresh={refreshData}
                    />
                  </div>
                  <button type="submit" className="btn-premium w-full py-4 text-base mt-6">{t('update_global_profile')}</button>
                </form>
              </motion.div>
            )}

            {activeTab === 'categories' && (
              <motion.div 
                key="categories"
                {...fadeIn}
                className="space-y-10"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-3xl font-bold font-display">{t('categories')}</h2>
                    <p className="text-slate-500 text-sm font-medium">{t('manage_expertise')}</p>
                  </div>
                  <button onClick={async () => {
                    const title = prompt('Category Name:');
                    if (title) {
                      await fetch('/api/categories', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ title, description: 'New expertise area', cover_image: '', content: 'Detailed overview...' })
                      });
                      refreshData();
                    }
                  }} className="btn-premium py-3 px-6">{t('add_new_category')}</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {categories.map(cat => (
                    <div key={cat.id} className="glass-card p-8 space-y-6 bg-white border-none">
                      <div className="flex justify-between items-start">
                        <div className="flex-1 space-y-2">
                          <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">{t('title')}</label>
                          <input 
                            defaultValue={cat.title}
                            onBlur={async (e) => {
                              await fetch(`/api/categories/${cat.id}`, {
                                method: 'PUT',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ ...cat, title: e.target.value })
                              });
                              refreshData();
                            }}
                            className="input-glass font-bold text-xl font-display" 
                          />
                        </div>
                        <button onClick={async () => {
                          if (confirm('Permanently delete this category?')) {
                            await fetch(`/api/categories/${cat.id}`, { method: 'DELETE' });
                            refreshData();
                          }
                        }} className="p-2 text-slate-300 hover:text-red-500 transition-colors ml-4"><Trash2 size={20}/></button>
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">{t('cover_asset')}</label>
                        <MediaPicker 
                          media={media} 
                          currentUrl={cat.cover_image} 
                          onSelect={async (url) => {
                            await fetch(`/api/categories/${cat.id}`, {
                              method: 'PUT',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({ ...cat, cover_image: url })
                            });
                            refreshData();
                          }}
                          onRefresh={refreshData}
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">{t('short_description')}</label>
                        <textarea 
                          defaultValue={cat.description}
                          onBlur={async (e) => {
                            await fetch(`/api/categories/${cat.id}`, {
                              method: 'PUT',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({ ...cat, description: e.target.value })
                            });
                            refreshData();
                          }}
                          className="input-glass text-sm h-24 resize-none"
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Detailed Overview (Content)</label>
                        <textarea 
                          defaultValue={cat.content}
                          onBlur={async (e) => {
                            await fetch(`/api/categories/${cat.id}`, {
                              method: 'PUT',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({ ...cat, content: e.target.value })
                            });
                            refreshData();
                          }}
                          className="input-glass text-sm h-40 resize-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'blogs' && (
              <motion.div 
                key="blogs"
                {...fadeIn}
                className="space-y-10"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-3xl font-bold font-display">Articles</h2>
                    <p className="text-slate-500 text-sm font-medium">Share your thoughts and tutorials</p>
                  </div>
                  <button onClick={async () => {
                    const title = prompt('Blog Title:');
                    if (title) {
                      const isFounder = confirm('Is this a Founder Blog?');
                      let category_id = null;
                      if (!isFounder) {
                        const catId = prompt('Enter Category ID (available: ' + categories.map(c => `${c.id}:${c.title}`).join(', ') + ')');
                        category_id = parseInt(catId || '0');
                      }
                      await fetch('/api/blogs', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ 
                          title, 
                          content: 'Start writing...', 
                          image: '', 
                          is_founder_blog: isFounder ? 1 : 0,
                          category_id
                        })
                      });
                      refreshData();
                    }
                  }} className="btn-premium py-3 px-6">Create New Post</button>
                </div>
                <div className="space-y-6">
                  {blogs.map(blog => (
                    <div key={blog.id} className="glass-card p-8 flex flex-col md:flex-row gap-10 bg-white border-none">
                      <div className="w-full md:w-48 space-y-3">
                        <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Feature Image</label>
                        <MediaPicker 
                          media={media} 
                          currentUrl={blog.image} 
                          onSelect={async (url) => {
                            await fetch(`/api/blogs/${blog.id}`, {
                              method: 'PUT',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({ ...blog, image: url })
                            });
                            refreshData();
                          }}
                          onRefresh={refreshData}
                        />
                      </div>
                      <div className="flex-1 space-y-6">
                        <div className="flex justify-between items-start">
                          <div className="flex-1 space-y-2">
                            <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">{t('title')}</label>
                            <input 
                              defaultValue={blog.title}
                              onBlur={async (e) => {
                                await fetch(`/api/blogs/${blog.id}`, {
                                  method: 'PUT',
                                  headers: { 'Content-Type': 'application/json' },
                                  body: JSON.stringify({ ...blog, title: e.target.value })
                                });
                                refreshData();
                              }}
                              className="input-glass text-2xl font-bold font-display w-full" 
                            />
                            <div className="flex items-center gap-3 mt-2">
                              <span className="text-[10px] text-indigo-600 font-extrabold uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full">
                                {blog.is_founder_blog ? 'Founder' : categories.find(c => c.id === blog.category_id)?.title || 'General'}
                              </span>
                              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{new Date(blog.created_at).toLocaleDateString()}</span>
                            </div>
                          </div>
                          <button onClick={async () => {
                            if (confirm('Permanently delete this article?')) {
                              await fetch(`/api/blogs/${blog.id}`, { method: 'DELETE' });
                              refreshData();
                            }
                          }} className="p-2 text-slate-300 hover:text-red-500 transition-colors ml-4"><Trash2 size={20}/></button>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">{t('your_message')}</label>
                          <textarea 
                            defaultValue={blog.content}
                            onBlur={async (e) => {
                              await fetch(`/api/blogs/${blog.id}`, {
                                method: 'PUT',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ ...blog, content: e.target.value })
                              });
                              refreshData();
                            }}
                            className="input-glass text-base h-40 resize-none"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'media' && (
              <motion.div 
                key="media"
                {...fadeIn}
                className="space-y-10"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-3xl font-bold font-display">{t('media_library')}</h2>
                    <p className="text-slate-500 text-sm font-medium">Manage your visual assets</p>
                  </div>
                  <label className="btn-premium cursor-pointer py-3 px-6">
                    <Upload size={20} /> {t('upload_image')}
                    <input 
                      type="file" 
                      className="hidden" 
                      accept="image/*"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          await uploadMedia(file);
                          refreshData();
                        }
                      }}
                    />
                  </label>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
                  {media.map(item => (
                    <motion.div 
                      key={item.id} 
                      whileHover={{ y: -5 }}
                      className="glass-card group relative aspect-square bg-white border-none"
                    >
                      <img src={item.url} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-3">
                        <button 
                          onClick={() => {
                            navigator.clipboard.writeText(window.location.origin + item.url);
                            alert('Asset URL copied');
                          }}
                          className="p-3 bg-white text-slate-900 rounded-2xl hover:bg-indigo-600 hover:text-white transition-all shadow-xl"
                          title="Copy Link"
                        >
                          <ExternalLink size={20} />
                        </button>
                        <button 
                          onClick={async () => {
                            if (confirm('Permanently delete this asset?')) {
                              await deleteMedia(item.id);
                              refreshData();
                            }
                          }}
                          className="p-3 bg-white text-red-600 rounded-2xl hover:bg-red-600 hover:text-white transition-all shadow-xl"
                          title="Delete"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'socials' && (
              <motion.div 
                key="socials"
                {...fadeIn}
                className="glass-card p-10 max-w-2xl bg-white border-none"
              >
                <h2 className="text-3xl font-bold mb-10 font-display">{t('social_links')}</h2>
                <div className="space-y-8">
                  {socials.map(social => (
                    <div key={social.id} className="space-y-3">
                      <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest ml-1">{social.platform}</label>
                      <input 
                        defaultValue={social.value} 
                        onBlur={async (e) => {
                          await fetch(`/api/socials/${social.id}`, {
                            method: 'PUT',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ value: e.target.value })
                          });
                          refreshData();
                        }}
                        className="input-glass" 
                      />
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'messages' && (
              <motion.div 
                key="messages"
                {...fadeIn}
                className="space-y-10"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-3xl font-bold font-display">{t('messages')}</h2>
                    <p className="text-slate-500 text-sm font-medium">Messages from your visitors</p>
                  </div>
                </div>
                <div className="space-y-6">
                  {messages.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-[2.5rem] border border-slate-100">
                      <p className="text-slate-400 font-medium">No messages yet.</p>
                    </div>
                  ) : (
                    messages.map(msg => (
                      <div key={msg.id} className="glass-card p-8 bg-white border-none space-y-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-xl font-bold font-display">{msg.name}</h3>
                            <p className="text-xs text-indigo-600 font-bold uppercase tracking-widest">{msg.profession} • {msg.category}</p>
                          </div>
                          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{new Date(msg.created_at).toLocaleDateString()}</span>
                        </div>
                        <p className="text-slate-600 text-sm leading-relaxed font-medium bg-slate-50 p-6 rounded-2xl">{msg.message}</p>
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Global Save Button */}
          <div className="mt-20 pt-10 border-t border-slate-100">
            {saveSummary && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 bg-green-50 text-green-700 rounded-2xl text-sm font-bold flex items-center gap-3 border border-green-100"
              >
                <Check size={18} /> {saveSummary}
              </motion.div>
            )}
            <button 
              onClick={handleSaveAll}
              disabled={isSaving}
              className="btn-premium w-full py-5 text-lg shadow-2xl shadow-indigo-200 flex items-center justify-center gap-3"
            >
              {isSaving ? t('sending') : <><Check size={24} /> {t('save_changes')}</>}
            </button>
            <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-6">
              Clicking save will synchronize all modifications and return you to the homepage.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
};

// --- Main App Entry ---

export default function App() {
  const [founder, setFounder] = useState<Founder | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [socials, setSocials] = useState<SocialLink[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [media, setMedia] = useState<Media[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [lang, setLang] = useState('bn');

  const t = (key: string) => TRANSLATIONS[lang]?.[key] || TRANSLATIONS['en']?.[key] || key;

  const loadData = async () => {
    const [f, c, s, b, m, auth] = await Promise.all([
      fetchFounder(),
      fetchCategories(),
      fetchSocials(),
      fetchBlogs(),
      fetchMedia(),
      checkAuth()
    ]);
    setFounder(f);
    setCategories(c);
    setSocials(s);
    setBlogs(b);
    setMedia(m);
    setIsAdmin(auth);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(formData))
    });
    if (res.ok) {
      setIsAdmin(true);
      loadData();
    } else {
      alert('Invalid credentials');
    }
  };

  const handleLogout = async () => {
    await fetch('/api/logout', { method: 'POST' });
    setIsAdmin(false);
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Routes>
          {/* Admin Route */}
          <Route path="/admin" element={
            <AdminPanel 
              founder={founder} 
              categories={categories} 
              blogs={blogs} 
              socials={socials} 
              media={media}
              isAdmin={isAdmin} 
              handleLogin={handleLogin} 
              handleLogout={handleLogout} 
              refreshData={loadData} 
              t={t}
            />
          } />
          
          {/* Public Routes */}
          <Route path="*" element={
            <>
              <Navbar lang={lang} setLang={setLang} t={t} />
              <main className="flex-1">
                <AnimatePresence mode="wait">
                  <Routes>
                    <Route path="/" element={<HomePage founder={founder} categories={categories} blogs={blogs} socials={socials} t={t} />} />
                    <Route path="/about" element={<AboutPage founder={founder} t={t} />} />
                    <Route path="/category/:id" element={<CategoryPage categories={categories} blogs={blogs} t={t} />} />
                    <Route path="/blog/:id" element={<BlogDetailPage blogs={blogs} t={t} />} />
                  </Routes>
                </AnimatePresence>
              </main>
              <Footer t={t} />
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
}
