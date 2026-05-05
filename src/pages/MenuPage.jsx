import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Mountain, Star, ArrowLeft, Search, Flame, Coffee, Sandwich, IceCream, Wine, ChefHat } from 'lucide-react';

const Stars = ({ count = 5, size = 'w-4 h-4' }) => (
  <>{Array.from({ length: count }, (_, i) => <Star key={i} className={`${size} fill-amber-400 text-amber-400`} />)}</>
);

const allMenuItems = [
  // Breakfast
  { id: 1, name: 'All Meat Omelette', desc: 'Omelette loaded with bacon, ham, sausage, and your choice of cheese. Available until 11:00 AM.', price: '$10.49', category: 'Breakfast', img: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80', popular: true },
  { id: 2, name: 'Small French Toast', desc: 'One slice of French toast, your choice of meat (bacon/sausage/ham), and one egg.', price: '$7.49', category: 'Breakfast', img: 'https://images.unsplash.com/photo-1639540016052-8b8f4ed5e0f2?auto=format&fit=crop&w=800&q=80', popular: false },
  { id: 3, name: 'Biscuits & Gravy', desc: 'Two homemade biscuits with thick and creamy sausage gravy, served with eggs.', price: '$8.99', category: 'Breakfast', img: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=800&q=80', popular: true },
  { id: 4, name: 'Pancake Stack', desc: 'Three fluffy pancakes with butter and real maple syrup. Add blueberries +$1.', price: '$8.49', category: 'Breakfast', img: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=800&q=80', popular: false },
  { id: 5, name: 'Breakfast Burrito', desc: 'Large tortilla filled with scrambled eggs, sausage, cheese, peppers, and fresh salsa.', price: '$9.99', category: 'Breakfast', img: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80', popular: false },
  { id: 6, name: 'Eggs Benedict', desc: 'Two poached eggs on an English muffin with ham and hollandaise sauce.', price: '$11.99', category: 'Breakfast', img: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=800&q=80', popular: true },

  // Lunch
  { id: 7, name: 'THE BORAH BURGER', desc: 'Two 6 oz beef patties, ham, bacon, mushrooms, and a blend of cheeses for a hearty meal.', price: '$21.99', category: 'Lunch', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80', popular: true },
  { id: 8, name: '9 Peaks Burger', desc: '6 oz beef patty, bacon, sliced ham, mushrooms, and two slices of cheese.', price: '$15.99', category: 'Lunch', img: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=800&q=80', popular: true },
  { id: 9, name: 'Chicken Bacon Ranch Wrap', desc: 'Grilled/crispy chicken with bacon, Swiss cheese, and fresh lettuce in a tortilla wrap.', price: '$12.99', category: 'Lunch', img: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80', popular: false },
  { id: 10, name: 'Jumbo Chicken Wings (10)', desc: 'Jumbo-sized chicken wings with your choice of sauce: BBQ, Garlic Parmesan, or Buffalo.', price: '$19.99', category: 'Lunch', img: 'https://images.unsplash.com/photo-1569691899455-88464f6d3ab1?auto=format&fit=crop&w=800&q=80', popular: true },
  { id: 11, name: 'Philly Cheesesteak', desc: 'Thinly sliced beef with onions, peppers, and melted provolone cheese on a hoagie roll.', price: '$14.99', category: 'Lunch', img: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&w=800&q=80', popular: false },
  { id: 12, name: 'Classic Club Sandwich', desc: 'Three layers of toasted bread with turkey, bacon, lettuce, tomato, and mayo.', price: '$11.99', category: 'Lunch', img: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80', popular: false },

  // Sides
  { id: 13, name: 'Fresh Hash Browns', desc: 'Freshly ground hash browns every day, fried golden crisp. Our specialty!', price: '$3.99', category: 'Sides', img: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=800&q=80', popular: true },
  { id: 14, name: 'Onion Rings', desc: 'Crispy battered onion rings, served with ranch dressing.', price: '$5.99', category: 'Sides', img: 'https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=800&q=80', popular: false },
  { id: 15, name: 'Loaded Fries', desc: 'French fries loaded with cheese sauce, bacon bits, green onions, and sour cream.', price: '$7.99', category: 'Sides', img: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80', popular: false },
  { id: 16, name: 'Side Salad', desc: 'Mixed greens with tomatoes, carrots, croutons, and choice of dressing.', price: '$4.99', category: 'Sides', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80', popular: false },

  // Drinks
  { id: 17, name: 'Fresh Brewed Coffee', desc: 'Freshly brewed premium arabica coffee. Free refills for dine-in.', price: '$2.99', category: 'Drinks', img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80', popular: true },
  { id: 18, name: 'Fresh Orange Juice', desc: 'Freshly squeezed orange juice, no added sugar.', price: '$3.49', category: 'Drinks', img: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=800&q=80', popular: false },
  { id: 19, name: 'Mountain Berry Smoothie', desc: 'A blend of strawberries, blueberries, yogurt, and natural honey.', price: '$5.99', category: 'Drinks', img: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=800&q=80', popular: false },
  { id: 20, name: 'Hot Chocolate', desc: 'Premium hot chocolate topped with whipped cream and chocolate sprinkles.', price: '$3.99', category: 'Drinks', img: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=800&q=80', popular: false },

  // Desserts
  { id: 21, name: 'Mountain Pie', desc: 'Homemade apple pie with vanilla ice cream and caramel sauce.', price: '$6.99', category: 'Desserts', img: 'https://images.unsplash.com/photo-1568571780765-9276ac8b75a2?auto=format&fit=crop&w=800&q=80', popular: true },
  { id: 22, name: 'Chocolate Lava Cake', desc: 'Warm chocolate cake with a molten center, served with ice cream.', price: '$7.99', category: 'Desserts', img: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=800&q=80', popular: false },
  { id: 23, name: 'Cheesecake Slice', desc: 'Classic New York cheesecake topped with seasonal fresh fruits.', price: '$6.49', category: 'Desserts', img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80', popular: false },
];

const categories = [
  { key: 'All', label: 'All', icon: ChefHat },
  { key: 'Breakfast', label: 'Breakfast', icon: Coffee },
  { key: 'Lunch', label: 'Lunch', icon: Sandwich },
  { key: 'Sides', label: 'Sides', icon: Flame },
  { key: 'Drinks', label: 'Drinks', icon: Wine },
  { key: 'Desserts', label: 'Desserts', icon: IceCream },
];

export default function MenuPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filtered = allMenuItems.filter(item => {
    const matchCat = activeFilter === 'All' || item.category === activeFilter;
    const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        item.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const groupedByCategory = filtered.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 overflow-x-hidden">
      {/* Navbar */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-slate-900'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 sm:h-20 items-center">
            <Link to="/" className="flex items-center gap-2">
              <Mountain className={`h-7 w-7 sm:h-8 sm:w-8 transition-colors ${scrolled ? 'text-amber-600' : 'text-amber-400'}`} />
              <span className={`font-bold text-xl sm:text-2xl tracking-tighter transition-colors ${scrolled ? 'text-slate-900' : 'text-white'}`}>9 Peaks.</span>
            </Link>
            <Link to="/" className={`inline-flex items-center gap-2 font-medium text-sm sm:text-base transition-colors ${scrolled ? 'text-slate-600 hover:text-amber-600' : 'text-white/80 hover:text-white'}`}>
              <ArrowLeft className="w-4 h-4" /> Back
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Header */}
      <section className="relative pt-16 sm:pt-20">
        <div className="bg-slate-900 py-12 sm:py-20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=80" alt="" className="w-full h-full object-cover" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 sm:mb-4">Full Menu</h1>
            <p className="text-slate-300 text-sm sm:text-lg max-w-2xl mx-auto mb-6 sm:mb-8">Explore our entire selection of dishes — from hearty breakfasts to sweet desserts.</p>

            {/* Search */}
            <div className="max-w-md mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search menu..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 sm:py-3.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white/20 transition-all text-sm sm:text-base"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Category Tabs */}
      <div className="sticky top-16 sm:top-20 z-40 bg-white border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1.5 sm:gap-2 py-3 sm:py-4 overflow-x-auto no-scrollbar" style={{ WebkitOverflowScrolling: 'touch', touchAction: 'pan-x' }}>
            {categories.map(cat => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.key}
                  onClick={() => setActiveFilter(cat.key)}
                  className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-full font-medium text-xs sm:text-sm whitespace-nowrap transition-all ${
                    activeFilter === cat.key
                      ? 'bg-amber-600 text-white shadow-md shadow-amber-600/20'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <Search className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-400 mb-2">Not found</h3>
            <p className="text-slate-400 text-sm">Try a different keyword or select another category.</p>
          </div>
        ) : (
          activeFilter === 'All' ? (
            // Grouped by category
            Object.entries(groupedByCategory).map(([category, items]) => (
              <div key={category} className="mb-10 sm:mb-14">
                <div className="flex items-center gap-3 mb-4 sm:mb-6">
                  <div className="bg-amber-100 p-2 rounded-lg text-amber-600">
                    {(() => { const Cat = categories.find(c => c.key === category); return Cat ? <Cat.icon className="w-5 h-5" /> : null; })()}
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{category}</h2>
                  <div className="flex-1 h-px bg-slate-200 ml-2"></div>
                  <span className="text-sm text-slate-400">{items.length} items</span>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
                  {items.map(item => <MenuItem key={item.id} item={item} />)}
                </div>
              </div>
            ))
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
              {filtered.map(item => <MenuItem key={item.id} item={item} />)}
            </div>
          )
        )}
      </main>

      {/* CTA */}
      <section className="bg-slate-900 py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 sm:mb-4">Found Your Favorite?</h3>
          <p className="text-slate-300 mb-6 sm:mb-8 text-sm sm:text-base">Reserve your table now and enjoy our finest dishes.</p>
          <Link to="/" className="inline-block bg-amber-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold hover:bg-amber-700 transition-colors shadow-lg shadow-amber-600/30 text-sm sm:text-base">
            Back to Home
          </Link>
        </div>
      </section>

      {/* Footer mini */}
      <footer className="bg-slate-950 text-slate-500 py-6 sm:py-8 text-center text-xs sm:text-sm">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Mountain className="w-5 h-5 text-amber-500" />
          <span className="font-bold text-white text-base">9 Peaks.</span>
        </div>
        &copy; {new Date().getFullYear()} 9 Peaks Restaurant &amp; Lounge. All rights reserved.
      </footer>
    </div>
  );
}

/* ── Menu Card Component ── */
function MenuItem({ item }) {
  return (
    <div className="bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-slate-100 flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={item.img} alt={item.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        {item.popular && (
          <div className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-amber-600 text-white text-[8px] sm:text-xs font-bold px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full flex items-center gap-0.5 sm:gap-1 shadow-md">
            <Flame className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> Popular
          </div>
        )}
        <div className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-white/90 backdrop-blur-sm text-amber-700 text-[10px] sm:text-sm font-bold px-2 sm:px-3 py-0.5 sm:py-1 rounded-full shadow-sm">
          {item.price}
        </div>
      </div>
      <div className="p-3 sm:p-5 flex flex-col flex-1">
        <span className="text-[8px] sm:text-[11px] font-semibold uppercase tracking-wider text-amber-600 bg-amber-50 px-1.5 sm:px-2 py-0.5 rounded-full self-start mb-1 sm:mb-2">{item.category}</span>
        <h4 className="text-xs sm:text-lg font-bold text-slate-900 mb-1 line-clamp-2">{item.name}</h4>
        <p className="text-slate-500 text-[10px] sm:text-sm leading-relaxed mb-2 sm:mb-3 flex-1 line-clamp-2 sm:line-clamp-none">{item.desc}</p>
        <div className="flex items-center gap-0.5 sm:gap-1">
          <Stars size="w-3 h-3 sm:w-3.5 sm:h-3.5" />
        </div>
      </div>
    </div>
  );
}
