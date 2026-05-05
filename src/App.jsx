import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Menu as MenuIcon, X, MapPin, Clock, Phone, Mountain, Star, ArrowRight, Quote, UtensilsCrossed, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import MenuPage from './pages/MenuPage';
import heroImg from './assets/images/hero.png';
import heroMobileImg from './assets/images/mobile.png';
import galSandwich from './assets/images/galery/sandwich-salad.jpg';
import galBurger from './assets/images/galery/burger-tater-tots.jpg';
import galKitchen from './assets/images/galery/interior-kitchen.jpg';
import galDining from './assets/images/galery/interior-dining.jpg';
import galExterior from './assets/images/galery/exterior-front.jpg';
import galExteriorSide from './assets/images/galery/exterior-side.jpg';
import galCornedBeef from './assets/images/galery/corned-beef-plate.jpg';

/* ── Framer Motion animation variants ── */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const staggerItem = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

/* ── Data ── */
const menuItems = [
  { id: 1, name: 'THE BORAH BURGER', desc: 'Two 6 oz beef patties, ham, bacon, mushrooms, and a blend of cheeses for a hearty meal.', price: '$21.99', category: 'Lunch', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80' },
  { id: 2, name: '9 Peaks Burger', desc: '6 oz beef patty, bacon, sliced ham, mushrooms, and two slices of cheese.', price: '$15.99', category: 'Lunch', img: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=800&q=80' },
  { id: 3, name: 'All Meat Omelette', desc: 'Omelette loaded with bacon, ham, sausage, and your choice of cheese. Available until 11:00 AM.', price: '$10.49', category: 'Breakfast', img: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80' },
  { id: 4, name: 'Small French Toast', desc: 'One slice of French toast, your choice of meat (bacon/sausage/ham), and one egg.', price: '$7.49', category: 'Breakfast', img: 'https://images.unsplash.com/photo-1639540016052-8b8f4ed5e0f2?auto=format&fit=crop&w=800&q=80' },
  { id: 5, name: 'Chicken Bacon Ranch Wrap', desc: 'Grilled/crispy chicken with bacon, Swiss cheese, and fresh lettuce in a tortilla wrap.', price: '$12.99', category: 'Lunch', img: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80' },
  { id: 6, name: 'Jumbo Chicken Wings (10)', desc: 'Jumbo-sized chicken wings with your choice of sauce: BBQ, Garlic Parmesan, or Buffalo.', price: '$19.99', category: 'Lunch', img: 'https://images.unsplash.com/photo-1569691899455-88464f6d3ab1?auto=format&fit=crop&w=800&q=80' },
];

const reviews = [
  { id: 1, text: "The breakfast bowl was delightful. I'm from the Deep South and usually won't order sausage gravy anywhere else but this gravy was really tasty! Shasta was a great server.", author: 'Customer', rating: 5 },
  { id: 2, text: 'My family and I are very grateful for the wonderful food you cook here. God bless your business.', author: 'Jeni', rating: 5 },
  { id: 3, text: 'You cannot find a better breakfast, service or atmosphere, all overlooking gorgeous mountains. Best bacon we have ever eaten.', author: 'Customer', rating: 5 },
];

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About Us' },
  { href: '#menu', label: 'Menu' },
  { href: '#gallery', label: 'Gallery' },
];

const Stars = ({ count = 5, size = 'w-4 h-4' }) => (
  <>{Array.from({ length: count }, (_, i) => <Star key={i} className={`${size} fill-amber-400 text-amber-400`} />)}</>
);

/* ── Component ── */
export default function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 4000,
          style: { background: '#1e293b', color: '#fff', borderRadius: '12px', padding: '14px 20px', fontSize: '14px' },
          success: { iconTheme: { primary: '#f59e0b', secondary: '#fff' } },
        }}
      />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/menu" element={<MenuPage />} />
      </Routes>
    </BrowserRouter>
  );
}

function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [showReservation, setShowReservation] = useState(false);

  // Navbar scroll effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Auto-close mobile menu on link click
  const handleNavClick = useCallback(() => setIsMenuOpen(false), []);

  const handleReservation = (e) => {
    e.preventDefault();
    toast.success('Reservation successfully sent! We will contact you for confirmation.', { icon: '🎉' });
    e.target.reset();
    setShowReservation(false);
  };

  // Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = showReservation ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [showReservation]);

  const filtered = activeFilter === 'All' ? menuItems : menuItems.filter(i => i.category === activeFilter);

  // Viewport animation helper
  const motionSection = {
    initial: 'hidden',
    whileInView: 'visible',
    viewport: { once: true, amount: 0.15 },
    variants: fadeUp,
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 overflow-x-hidden">
      {/* ═══ Navigation ═══ */}
      <nav className={`fixed w-full z-50 transition-all duration-500 pt-[env(safe-area-inset-top)] ${scrolled ? 'py-2 sm:py-3' : 'py-1 sm:py-0'}`}>
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-xl shadow-lg shadow-black/5 rounded-2xl border border-slate-200/60 mx-3 sm:mx-6 lg:mx-auto' : ''}`}>
          <div className="flex justify-between h-16 sm:h-18 items-center px-1 sm:px-2">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-2 group">
              <Mountain className={`h-7 w-7 transition-colors ${scrolled ? 'text-amber-600' : 'text-amber-400'}`} />
              <span className={`font-bold text-xl sm:text-2xl tracking-tighter transition-colors ${scrolled ? 'text-slate-900' : 'text-white'}`}>9 Peaks.</span>
            </a>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map(l => (
                <a key={l.href} href={l.href} className={`relative px-4 py-2 rounded-lg font-medium text-sm transition-all ${scrolled ? 'text-slate-600 hover:text-amber-600 hover:bg-amber-50' : 'text-white/80 hover:text-white hover:bg-white/10'}`}>
                  {l.label}
                </a>
              ))}
              <button onClick={() => setShowReservation(true)} className="ml-2 bg-amber-600 text-white px-5 py-2 rounded-full font-semibold text-sm hover:bg-amber-700 transition-all shadow-md shadow-amber-600/20 hover:shadow-lg hover:shadow-amber-600/30 active:scale-95">
                Reservation
              </button>
            </div>

            {/* Mobile hamburger */}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className={`md:hidden p-2 rounded-lg transition-colors ${scrolled ? 'text-slate-600 hover:bg-slate-100' : 'text-white hover:bg-white/10'}`}>
              {isMenuOpen ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="md:hidden mx-3 sm:mx-6 mt-2 bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden"
            >
              <div className="px-3 py-4 space-y-1">
                {navLinks.map(l => (
                  <a key={l.href} href={l.href} onClick={handleNavClick} className="flex items-center gap-3 px-4 py-3 text-slate-700 font-medium hover:bg-amber-50 hover:text-amber-600 rounded-xl transition-colors text-sm">{l.label}</a>
                ))}
                <div className="pt-2 border-t border-slate-100 mt-2">
                  <button onClick={() => { handleNavClick(); setShowReservation(true); }} className="w-full bg-amber-600 text-white font-bold py-3 rounded-xl hover:bg-amber-700 transition-colors text-sm">Reserve Now</button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ═══ Hero ═══ */}
      <section id="home" className="relative pt-16 sm:pt-20 pb-16 sm:pb-32 flex items-center min-h-dvh">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <picture>
            <source media="(min-width: 768px)" srcSet={heroImg} />
            <img src={heroMobileImg} alt="Restaurant Interior" className="w-full h-full object-cover brightness-[0.3]" fetchPriority="high" />
          </picture>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left w-full mt-8 sm:mt-0">
          <span className="text-amber-500 font-bold tracking-[0.2em] uppercase text-[11px] sm:text-sm md:text-base mb-3 sm:mb-4 block drop-shadow-sm">Breakfast &amp; Mountain Views</span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-4 sm:mb-6 leading-[1.15] sm:leading-tight tracking-tight drop-shadow-lg">9 Peaks Restaurant<br />&amp; Lounge</h1>
          <p className="mt-3 sm:mt-4 text-[15px] sm:text-lg md:text-xl text-slate-200 max-w-2xl mx-auto md:mx-0 mb-8 sm:mb-10 leading-relaxed drop-shadow-md">Enjoy the best breakfast with a breathtaking mountain atmosphere. Freshly ground hash browns every morning and our signature menus are ready to indulge you.</p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start">
            <button onClick={() => setShowReservation(true)} className="bg-amber-600 text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-bold hover:bg-amber-700 transition-colors shadow-lg shadow-amber-600/30 text-center text-sm sm:text-base w-full sm:w-auto">Book a Table</button>
            <a href="#menu" className="border border-white/60 bg-black/20 backdrop-blur-sm text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-bold hover:bg-white hover:text-slate-900 transition-all text-center text-sm sm:text-base w-full sm:w-auto">View Menu</a>
          </div>
        </div>
      </section>

      {/* ═══ Info Bar ═══ */}
      <motion.section {...motionSection} className="bg-white py-6 sm:py-12 border-b border-slate-100">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
          {[
            { icon: Phone, title: 'Contact / To-Go', sub: '+1 (208) 569-6831' },
            { icon: Clock, title: 'Opening Hours', sub: 'Tue–Sun: 7:00 AM–10:00 PM' },
            { icon: MapPin, title: 'Location', sub: '503 Custer St, Mackay, ID' },
            { icon: Star, title: 'Google Rating', sub: '4.8 / 5.0 (100 Reviews)' },
          ].map((item, i) => (
            <motion.div key={i} variants={staggerItem} className="flex items-start gap-3">
              <div className="bg-amber-100 p-2 sm:p-3 rounded-full text-amber-600 shrink-0"><item.icon className="w-4 h-4 sm:w-5 sm:h-5" /></div>
              <div className="min-w-0">
                <h3 className="font-bold text-slate-900 text-xs sm:text-sm">{item.title}</h3>
                <p className="text-slate-500 text-[11px] sm:text-sm truncate">{item.sub}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* ═══ About ═══ */}
      <motion.section id="about" {...motionSection} className="py-14 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-10 sm:gap-14 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="lg:w-1/2 w-full overflow-hidden rounded-3xl shadow-xl">
            <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80" alt="Suasana 9 Peaks" loading="lazy" className="w-full h-[300px] sm:h-[350px] lg:h-[420px] object-cover hover:scale-105 transition-transform duration-700" />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }} className="lg:w-1/2">
            <h2 className="text-amber-600 font-semibold tracking-wider uppercase text-xs sm:text-sm mb-2">About Us</h2>
            <h3 className="text-2xl sm:text-3xl md:text-5xl font-bold text-slate-900 mb-4 sm:mb-6 leading-tight">The Story Behind<br className="sm:hidden" /> 9 Peaks</h3>
            <p className="text-slate-600 leading-relaxed mb-3 sm:mb-4 text-sm sm:text-base">Nestled at the foothills, 9 Peaks Restaurant &amp; Lounge offers a dining experience that combines home-cooked flavors with stunning panoramic mountain views.</p>
            <p className="text-slate-600 leading-relaxed mb-6 sm:mb-8 text-sm sm:text-base">We pride ourselves on using fresh local ingredients — our hash browns are ground fresh every morning, and every dish is crafted with utmost care.</p>
            <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:gap-4">
              {[
                { icon: UtensilsCrossed, label: 'Fresh Daily Ingredients' },
                { icon: Mountain, label: 'Mountain Views' },
                { icon: Heart, label: 'Cooked with Love' },
              ].map((f, i) => (
                <div key={i} className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-2 text-center sm:text-left bg-amber-50 sm:bg-transparent rounded-xl sm:rounded-none px-2 py-3 sm:p-0">
                  <div className="bg-amber-100 sm:bg-transparent p-2 sm:p-0 rounded-full">
                    <f.icon className="w-5 h-5 text-amber-600" />
                  </div>
                  <span className="font-medium text-xs sm:text-sm text-slate-700 leading-tight">{f.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* ═══ Menu ═══ */}
      <motion.section id="menu" {...motionSection} className="py-12 sm:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-amber-600 font-semibold tracking-wider uppercase text-sm mb-2">Special Selections</h2>
            <h3 className="text-2xl sm:text-3xl md:text-5xl font-bold text-slate-900 mb-4">Our Signature Menu</h3>
            <p className="text-slate-600">Explore our finest culinary creations designed to indulge your taste buds.</p>
          </div>

          {/* Filter Tabs */}
          <div className="flex justify-center gap-3 mb-12">
            {['All', 'Breakfast', 'Lunch'].map(cat => (
              <button key={cat} onClick={() => setActiveFilter(cat)} className={`px-5 py-2 rounded-full font-medium text-sm transition-colors ${activeFilter === cat ? 'bg-amber-600 text-white shadow-md shadow-amber-600/20' : 'bg-white text-slate-600 border border-slate-200 hover:border-amber-300 hover:text-amber-600'}`}>
                {cat === 'All' ? 'All' : cat}
              </button>
            ))}
          </div>

          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {filtered.map(item => (
              <motion.div key={item.id} variants={staggerItem} whileHover={{ y: -4 }} className="bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow group border border-slate-100 flex flex-col">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={item.img} alt={item.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-3 sm:p-5 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-[9px] sm:text-[11px] font-semibold uppercase tracking-wider text-amber-600 bg-amber-50 px-1.5 sm:px-2 py-0.5 rounded-full">{item.category}</span>
                    <span className="text-amber-600 font-bold text-xs sm:text-base whitespace-nowrap">{item.price}</span>
                  </div>
                  <h4 className="text-sm sm:text-lg font-bold text-slate-900 mt-1 mb-1 sm:mb-2 line-clamp-2">{item.name}</h4>
                  <p className="text-slate-500 text-[11px] sm:text-sm mb-2 sm:mb-4 leading-relaxed flex-1 line-clamp-2 sm:line-clamp-none">{item.desc}</p>
                  <div className="mt-auto flex items-center gap-0.5 sm:gap-1 text-xs text-slate-400">
                    <Stars size="w-3 h-3 sm:w-4 sm:h-4" /><span className="ml-1 text-slate-600 font-medium text-[10px] sm:text-xs">Bestseller</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-12 text-center">
            <Link to="/menu" className="inline-flex items-center gap-2 text-amber-600 font-bold hover:text-amber-700 transition-colors">View Full Menu <ArrowRight className="w-5 h-5" /></Link>
          </div>
        </div>
      </motion.section>

      {/* ═══ Gallery ═══ */}
      <motion.section id="gallery" {...motionSection} className="py-12 sm:py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
            <h2 className="text-amber-600 font-semibold tracking-wider uppercase text-sm mb-2">Atmosphere</h2>
            <h3 className="text-2xl sm:text-3xl md:text-5xl font-bold text-slate-900 mb-4">Our Restaurant Gallery</h3>
            <p className="text-slate-600">Get a glimpse of the cozy atmosphere and breathtaking mountain views that await you at 9 Peaks.</p>
          </div>
          
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={16}
            slidesPerView={1.2}
            breakpoints={{
              640: { slidesPerView: 2.2, spaceBetween: 24 },
              1024: { slidesPerView: 3.5, spaceBetween: 32 }
            }}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            pagination={{ clickable: true, dynamicBullets: true }}
            className="pb-16"
          >
            {[
              { src: galExterior, alt: 'Restaurant Exterior', label: 'Our Place' },
              { src: galExteriorSide, alt: 'Restaurant Side View', label: 'Welcome' },
              { src: galKitchen, alt: 'Kitchen & Counter Area', label: 'Fresh Eggs Daily' },
              { src: galDining, alt: 'Dining Room Interior', label: 'Cozy Dining' },
              { src: galSandwich, alt: 'Reuben Sandwich with Salad', label: 'Signature Reuben' },
              { src: galBurger, alt: '9 Peaks Burger with Tater Tots', label: 'The 9 Peaks Burger' },
              { src: galCornedBeef, alt: 'Corned Beef Plate', label: 'Homestyle Plates' },
            ].map((item, idx) => (
              <SwiperSlide key={idx}>
                <div className="rounded-2xl overflow-hidden aspect-[4/5] sm:aspect-[4/3] relative group shadow-sm border border-slate-100">
                  <img src={item.src} alt={item.alt} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10 group-hover:from-black/30 group-hover:to-transparent transition-all duration-500" />
                  <span className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 text-white font-bold text-sm sm:text-base drop-shadow-lg opacity-90 group-hover:opacity-100 transition-opacity">{item.label}</span>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </motion.section>

      {/* ═══ Location ═══ */}
      <motion.section id="location" {...motionSection} className="relative py-20 sm:py-32 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80" alt="" className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/60" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Left: Text content */}
            <div>
              <h2 className="text-amber-500 font-semibold tracking-wider uppercase text-sm mb-3">Find Us</h2>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">In the Heart of<br />Idaho Mountains</h3>
              <p className="text-slate-300 mb-8 leading-relaxed text-sm sm:text-base max-w-lg">Nestled at the foothills with breathtaking views of the 9 peaks. We await your arrival for an unforgettable dining experience.</p>

              {/* Info items */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4">
                  <div className="bg-amber-600/20 backdrop-blur-sm border border-amber-500/30 p-3 rounded-xl shrink-0">
                    <MapPin className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">503 Custer St, Mackay</p>
                    <p className="text-slate-400 text-xs">Idaho 83251, United States</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-amber-600/20 backdrop-blur-sm border border-amber-500/30 p-3 rounded-xl shrink-0">
                    <Clock className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Tuesday – Sunday: 7:00 AM – 10:00 PM</p>
                    <p className="text-red-400 text-xs">Closed on Mondays</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-amber-600/20 backdrop-blur-sm border border-amber-500/30 p-3 rounded-xl shrink-0">
                    <Phone className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">+1 (208) 569-6831</p>
                    <p className="text-slate-400 text-xs">Call &amp; To-Go Orders</p>
                  </div>
                </div>
              </div>

              <a href="https://www.google.com/maps/place/9+Peaks+Restaurant+and+Lounge/@43.915463,-113.614774" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-amber-600 text-white px-6 py-3 rounded-full font-bold hover:bg-amber-700 transition-colors shadow-lg shadow-amber-600/30 text-sm">
                <MapPin className="w-4 h-4" /> Open in Google Maps
              </a>
            </div>

            {/* Right: Map embed */}
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/10 aspect-[4/3]">
              <iframe
                title="Lokasi 9 Peaks Restaurant"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d718.5303192472106!2d-113.6147738303612!3d43.915463164276794!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x53561dd9be76f0b1%3A0x462667e71985551d!2s9%20Peaks%20Restaurant%20and%20Lounge!5e1!3m2!1sid!2sid!4v1777961519693!5m2!1sid!2sid"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </motion.section>

      {/* ═══ Reservation Modal Overlay ═══ */}
      <AnimatePresence>
        {showReservation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowReservation(false)} />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative bg-white rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto z-10"
            >
              {/* Header */}
              <div className="bg-slate-900 p-6 sm:p-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80')] opacity-20 bg-cover bg-center" />
                <button onClick={() => setShowReservation(false)} className="absolute top-4 right-4 text-white/60 hover:text-white z-10 bg-white/10 rounded-full p-1.5"><X className="w-5 h-5" /></button>
                <div className="relative z-10">
                  <h2 className="text-amber-500 font-semibold tracking-wider uppercase text-xs sm:text-sm mb-1">Reservation</h2>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">Book Your Table</h3>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleReservation} className="p-6 sm:p-8 space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name</label>
                    <input type="text" required minLength={2} className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all text-sm" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Phone Number</label>
                    <input type="tel" required pattern="[0-9+\-\s]{8,}" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all text-sm" placeholder="+1 (208)..." />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Date</label>
                    <input type="date" required className="w-full px-3 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Time</label>
                    <input type="time" required className="w-full px-3 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Party Size</label>
                    <select required className="w-full px-3 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all bg-white text-sm">
                      <option>1</option>
                      <option>2</option>
                      <option>3-4</option>
                      <option>5+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Special Requests (Optional)</label>
                  <textarea rows="2" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all resize-none text-sm" placeholder="Allergies, birthdays, etc..."></textarea>
                </div>

                <button type="submit" className="w-full bg-amber-600 text-white font-bold py-3 rounded-lg hover:bg-amber-700 transition-colors shadow-lg shadow-amber-600/20 text-sm">Confirm Reservation</button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ Footer ═══ */}
      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          <div className="col-span-2 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Mountain className="h-8 w-8 text-amber-500" />
              <span className="font-bold text-2xl tracking-tighter text-white">9 Peaks.</span>
            </div>
            <p className="max-w-md text-sm mb-6">Serving the best breakfast and a cozy atmosphere with unparalleled mountain views.</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {navLinks.map(l => (
                <li key={l.href}><a href={l.href} className="hover:text-amber-500 transition-colors">{l.label}</a></li>
              ))}
              <li><button onClick={() => setShowReservation(true)} className="hover:text-amber-500 transition-colors">Reservation</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-amber-500 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Terms &amp; Conditions</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-800 text-sm text-center">
          &copy; {new Date().getFullYear()} 9 Peaks Restaurant &amp; Lounge. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
