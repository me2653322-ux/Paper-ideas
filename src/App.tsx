/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Star, 
  Sparkles, 
  Gift, 
  BookOpen, 
  Home, 
  Box, 
  MessageCircle, 
  Flower2, 
  ChevronRight,
  Menu,
  X
} from 'lucide-react';

// --- Types ---
type Section = 'home' | 'gifts' | 'bookmarks' | 'decor' | 'boxes' | 'messages' | 'holidays';

interface ContentItem {
  title: string;
  description: string;
  steps: string[];
  image: string;
}

// --- Data ---
const SECTIONS_DATA: Record<Exclude<Section, 'home'>, ContentItem[]> = {
  gifts: [
    {
      title: "برطمان السعادة",
      description: "هدية بسيطة ومعبرة لصديقتك المفضلة.",
      steps: [
        "أحضري برطمان زجاجي نظيف.",
        "قصي أوراق ملونة صغيرة.",
        "اكتبي ذكرى حلوة أو صفة جميلة في صديقتك على كل ورقة.",
        "اطوي الأوراق وضعيها في البرطمان.",
        "زيني البرطمان بشريط ستان وقلوب ورقية."
      ],
      image: "https://picsum.photos/seed/gift-jar/600/400"
    },
    {
      title: "سوار الصداقة الورقي",
      description: "أساور ملونة وسهلة الصنع.",
      steps: [
        "قصي شرائط ورقية ملونة بعرض 1 سم.",
        "قومي بطي الشرائط بشكل متداخل (Z-fold).",
        "اربطي الطرفين معاً.",
        "ارسمي قلوب صغيرة على السوار."
      ],
      image: "https://picsum.photos/seed/bracelet/600/400"
    }
  ],
  bookmarks: [
    {
      title: "فاصل القطة الشقية",
      description: "فاصل كتب يظهر من أعلى الصفحة.",
      steps: [
        "ارسمي شكل قطة على ورق مقوى.",
        "قصي الشكل مع ترك اليدين متصلتين بالجسم.",
        "استخدمي كتر (بإشراف الكبار) لعمل فتحة تحت اليدين.",
        "الآن يمكن للقطة أن تمسك بالصفحة!"
      ],
      image: "https://picsum.photos/seed/bookmark-cat/600/400"
    },
    {
      title: "فاصل الزاوية الملون",
      description: "يحمي زوايا كتبك ويزينها.",
      steps: [
        "قصي مربعاً من الورق الملون.",
        "اطويه ليصبح مثلثاً.",
        "اطوي الزوايا للداخل لتكوين جيب.",
        "زيني الجيب برسومات فراشات أو نجوم."
      ],
      image: "https://picsum.photos/seed/bookmark-corner/600/400"
    }
  ],
  decor: [
    {
      title: "ستارة القلوب الطائرة",
      description: "تضيف لمسة سحرية لغرفتك.",
      steps: [
        "قصي الكثير من القلوب الورقية بأحجام مختلفة.",
        "استخدمي خيطاً شفافاً وإبرة.",
        "مرري الخيط عبر القلوب واتركي مسافات بينها.",
        "علقي الخيوط على باب الغرفة أو الحائط."
      ],
      image: "https://picsum.photos/seed/decor-hearts/600/400"
    }
  ],
  boxes: [
    {
      title: "علبة الأوريجامي البسيطة",
      description: "علبة مربعة بدون استخدام أي لاصق.",
      steps: [
        "ابدئي بورقة مربعة تماماً.",
        "اطوي الورقة من المنتصف مرتين لتحديد المركز.",
        "اطوي الزوايا الأربع نحو المركز.",
        "اتبعي خطوات طي الجوانب لرفع الحواف.",
        "ستحصلين على علبة متينة وجميلة."
      ],
      image: "https://picsum.photos/seed/paper-box/600/400"
    }
  ],
  messages: [
    {
      title: "رسالة الوردة المتفتحة",
      description: "رسالة تفتح بتلاتها عند وضعها في الماء (أو يدوياً).",
      steps: [
        "ارسمي وردة ببتلات كبيرة.",
        "اكتبي رسالتك في قلب الوردة.",
        "اطوي البتلات نحو الداخل لتغطي الرسالة.",
        "قدميها لصديقتك لتفتحها وتفاجأ بالكلمات."
      ],
      image: "https://picsum.photos/seed/message-flower/600/400"
    }
  ],
  holidays: [
    {
      title: "أرنب شم النسيم الورقي",
      description: "زينة لطيفة للاحتفال بالربيع.",
      steps: [
        "قصي دائرتين من الورق الأبيض (واحدة كبيرة للجسم وواحدة صغيرة للرأس).",
        "قصي أذنين طويلتين.",
        "الصقي الأجزاء معاً.",
        "ارسمي وجهاً ضاحكاً وأضيفي فيونكة وردية."
      ],
      image: "https://picsum.photos/seed/easter-bunny/600/400"
    }
  ]
};

// --- Components ---

const Navbar = ({ activeSection, setActiveSection }: { activeSection: Section, setActiveSection: (s: Section) => void }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems: { id: Section; label: string; icon: any }[] = [
    { id: 'home', label: 'الرئيسية', icon: Home },
    { id: 'gifts', label: 'هدايا للصحاب', icon: Gift },
    { id: 'bookmarks', label: 'فواصل كتب', icon: BookOpen },
    { id: 'decor', label: 'تزيين الأوضة', icon: Sparkles },
    { id: 'boxes', label: 'علب ورقية', icon: Box },
    { id: 'messages', label: 'رسائل لطيفة', icon: MessageCircle },
    { id: 'holidays', label: 'الأعياد', icon: Flower2 },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-cute-pink/20 px-4 py-3">
      <div className="max-w-7xl mx-auto flex justify-between items-center flex-row-reverse">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveSection('home')}>
          <Heart className="text-accent-pink fill-accent-pink w-6 h-6" />
          <span className="text-xl font-bold text-accent-pink">بستان الورق</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-6 flex-row-reverse">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`flex items-center gap-1 px-3 py-1 rounded-full transition-all duration-300 ${
                activeSection === item.id 
                ? 'bg-cute-pink text-white shadow-md' 
                : 'text-gray-600 hover:bg-soft-pink hover:text-accent-pink'
              }`}
            >
              <item.icon className="w-4 h-4" />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button className="lg:hidden text-accent-pink" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-cute-pink/20 p-4 flex flex-col gap-2 items-end"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveSection(item.id);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-end gap-3 p-3 rounded-xl transition-all ${
                  activeSection === item.id ? 'bg-soft-pink text-accent-pink' : 'text-gray-600'
                }`}
              >
                <span className="font-medium">{item.label}</span>
                <item.icon className="w-5 h-5" />
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const FloatingShapes = () => (
  <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
    {[...Array(12)].map((_, i) => (
      <motion.div
        key={i}
        initial={{ 
          x: Math.random() * 100 + '%', 
          y: Math.random() * 100 + '%',
          opacity: 0.2,
          scale: Math.random() * 0.5 + 0.5
        }}
        animate={{ 
          y: ['-10%', '110%'],
          rotate: [0, 360],
        }}
        transition={{ 
          duration: Math.random() * 20 + 20, 
          repeat: Infinity, 
          ease: "linear" 
        }}
        className="absolute text-cute-pink/30"
      >
        {i % 3 === 0 ? <Heart size={24} fill="currentColor" /> : i % 3 === 1 ? <Star size={24} fill="currentColor" /> : <Flower2 size={24} />}
      </motion.div>
    ))}
  </div>
);

const Hero = ({ onExplore }: { onExplore: (s: Section) => void }) => (
  <section className="relative pt-32 pb-20 px-4 overflow-hidden">
    <div className="max-w-4xl mx-auto text-center relative z-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="mb-8 inline-block"
      >
        <div className="relative">
          <img 
            src="https://picsum.photos/seed/crafts-hero/800/400" 
            alt="Crafts" 
            className="rounded-3xl cute-shadow border-4 border-white"
            referrerPolicy="no-referrer"
          />
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute -top-6 -right-6 bg-accent-pink text-white p-4 rounded-full shadow-lg"
          >
            <Sparkles size={32} />
          </motion.div>
        </div>
      </motion.div>
      
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-4xl md:text-6xl font-bold text-accent-pink mb-6"
      >
        أفكار هدايا وأشغال يدوية
      </motion.h1>
      
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed"
      >
        أهلاً بكِ في عالمنا الملون! هنا ستجدين أسهل الطرق لصنع أجمل الأشياء بالورق لتهديها لصديقاتك وتزيني بها غرفتك.
      </motion.p>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="flex flex-wrap justify-center gap-4"
      >
        <button 
          onClick={() => onExplore('gifts')}
          className="bg-accent-pink text-white px-8 py-4 rounded-full text-lg font-bold shadow-lg hover:bg-pink-600 transition-all transform hover:scale-105 flex items-center gap-2"
        >
          ابدئي الإبداع الآن
          <ChevronRight />
        </button>
      </motion.div>
    </div>
  </section>
);

const SectionView = ({ type }: { type: Exclude<Section, 'home'> }) => {
  const items = SECTIONS_DATA[type];
  
  return (
    <div className="max-w-6xl mx-auto px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-bold text-accent-pink mb-4">
          {type === 'gifts' && 'هدايا سهلة للصحاب'}
          {type === 'bookmarks' && 'فواصل كتب بأشكال جميلة'}
          {type === 'decor' && 'أفكار لتزيين الأوضة'}
          {type === 'boxes' && 'علب ورقية بدون لصق'}
          {type === 'messages' && 'رسائل وكلمات لطيفة'}
          {type === 'holidays' && 'أفكار لشم النسيم والأعياد'}
        </h2>
        <div className="w-24 h-1 bg-cute-pink mx-auto rounded-full"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {items.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.2 }}
            className="bg-white rounded-3xl overflow-hidden cute-shadow border border-soft-pink flex flex-col"
          >
            <div className="h-64 overflow-hidden">
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-8 flex-1 flex flex-col text-right">
              <h3 className="text-2xl font-bold text-accent-pink mb-3">{item.title}</h3>
              <p className="text-gray-600 mb-6">{item.description}</p>
              
              <div className="bg-soft-pink/30 p-6 rounded-2xl border border-soft-pink/50">
                <h4 className="font-bold text-accent-pink mb-4 flex items-center justify-end gap-2">
                  الخطوات السهلة
                  <Sparkles size={18} />
                </h4>
                <ul className="space-y-3">
                  {item.steps.map((step, sIdx) => (
                    <li key={sIdx} className="flex items-start justify-end gap-3 text-gray-700">
                      <span>{step}</span>
                      <span className="bg-white text-accent-pink w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 border border-cute-pink">
                        {sIdx + 1}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const Footer = () => (
  <footer className="bg-soft-pink py-12 px-4 border-t border-cute-pink/20">
    <div className="max-w-4xl mx-auto text-center">
      <div className="flex justify-center gap-4 mb-6">
        <Heart className="text-accent-pink fill-accent-pink" />
        <Star className="text-accent-pink fill-accent-pink" />
        <Flower2 className="text-accent-pink" />
      </div>
      <p className="text-accent-pink font-medium mb-2">صنع بكل حب للبنات المبدعات</p>
      <p className="text-gray-500 text-sm">© 2026 بستان الأشغال اليدوية - جميع الحقوق محفوظة</p>
    </div>
  </footer>
);

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>('home');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSection]);

  return (
    <div className="min-h-screen flex flex-col dir-rtl" style={{ direction: 'rtl' }}>
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      <FloatingShapes />
      
      <main className="flex-1 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {activeSection === 'home' ? (
              <>
                <Hero onExplore={setActiveSection} />
                
                {/* Quick Categories */}
                <section className="py-20 px-4 bg-white/50">
                  <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl font-bold text-center text-accent-pink mb-12">اكتشفي الأقسام</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                      {[
                        { id: 'gifts', label: 'هدايا', icon: Gift },
                        { id: 'bookmarks', label: 'فواصل', icon: BookOpen },
                        { id: 'decor', label: 'تزيين', icon: Sparkles },
                        { id: 'boxes', label: 'علب', icon: Box },
                        { id: 'messages', label: 'رسائل', icon: MessageCircle },
                        { id: 'holidays', label: 'أعياد', icon: Flower2 },
                      ].map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => setActiveSection(cat.id as Section)}
                          className="bg-white p-6 rounded-3xl cute-shadow border border-soft-pink hover:bg-soft-pink transition-all group"
                        >
                          <div className="bg-soft-pink w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-white transition-colors">
                            <cat.icon className="text-accent-pink" />
                          </div>
                          <span className="font-bold text-gray-700">{cat.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </section>
              </>
            ) : (
              <SectionView type={activeSection as Exclude<Section, 'home'>} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
