import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Clock, Phone, Instagram, Facebook, ArrowRight, ShoppingBag, X, Check, Plus, Minus } from 'lucide-react';

const LOGO_URL = "https://storage.googleapis.com/aistudio-janus-prod-app-data/11321968213/18260799650033282218/1742076554900-fuse.png";
const IMAGES = {
  hero: "https://storage.googleapis.com/aistudio-janus-prod-app-data/11321968213/18260799650033282218/1742076554900-4.jpg",
  about: "https://storage.googleapis.com/aistudio-janus-prod-app-data/11321968213/18260799650033282218/1742076554900-1.jpg",
  gallery1: "https://storage.googleapis.com/aistudio-janus-prod-app-data/11321968213/18260799650033282218/1742076554900-3.jpg",
  gallery2: "https://storage.googleapis.com/aistudio-janus-prod-app-data/11321968213/18260799650033282218/1742076554900-5.jpg",
};

const MENU_CATEGORIES = ["Appetizers", "Sushi", "Sashimi", "Rolls"];

const MENU_ITEMS = [
  // Appetizers
  { category: "Appetizers", name: "Miso Soup", price: "$3.00", description: "Light soy sauce broth, tofu, seaweed, green onion" },
  { category: "Appetizers", name: "Edamame", price: "$5.99", description: "Steamed soybeans with sea salt" },
  { category: "Appetizers", name: "Dumplings (6 pcs)", price: "$7.99", description: "Steamed or pan-fried; choice of chicken, pork, or vegetable" },
  { category: "Appetizers", name: "Chicken Karaage", price: "$9.99", description: "Japanese style crispy fried chicken" },
  { category: "Appetizers", name: "Spring Roll", price: "$9.99", description: "Crispy vegetable spring rolls with sweet chili sauce" },
  
  // Sushi (Nigiri)
  { category: "Sushi", name: "Tuna (Maguro)", price: "$4.00", description: "Fresh tuna slice over pressed rice" },
  { category: "Sushi", name: "Salmon (Sake)", price: "$4.00", description: "Fresh salmon slice over pressed rice" },
  { category: "Sushi", name: "Yellowtail (Hamachi)", price: "$6.00", description: "Fresh yellowtail slice over pressed rice" },
  { category: "Sushi", name: "Eel (Unagi)", price: "$6.00", description: "Grilled freshwater eel with sweet sauce over pressed rice" },
  { category: "Sushi", name: "Shrimp (Ebi)", price: "$4.00", description: "Cooked shrimp over pressed rice" },
  
  // Sashimi
  { category: "Sashimi", name: "Tuna Sashimi", price: "$4.00", description: "Fresh, premium cut tuna slices" },
  { category: "Sashimi", name: "Salmon Sashimi", price: "$4.00", description: "Fresh, premium cut salmon slices" },
  { category: "Sashimi", name: "Yellowtail Sashimi", price: "$6.00", description: "Fresh, premium cut yellowtail slices" },
  
  // Rolls
  { category: "Rolls", name: "California Roll", price: "$7.99", description: "Crab, avocado, cucumber" },
  { category: "Rolls", name: "Spicy Tuna Roll", price: "$8.99", description: "Spicy tuna with cucumber" },
  { category: "Rolls", name: "Rainbow Roll", price: "$16.99", description: "Avocado, cucumber, crab top with salmon, tuna, crab, yellowtail" },
  { category: "Rolls", name: "Oswego Roll", price: "$15.99", description: "Shrimp tempura, cucumber, cream cheese, and crab topped with sweet chili sauce" },
  { category: "Rolls", name: "Red Dragon", price: "$16.99", description: "Shrimp tempura, avocado, cucumber, topped with spicy tuna and eel sauce" },
  { category: "Rolls", name: "Fuse Roll", price: "$15.99", description: "Crab, cream cheese, and cucumber topped with salmon, lemon ponzu, and sriracha" },
];

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
  >
    {children}
  </motion.div>
);

interface CartItem {
  name: string;
  price: number;
  quantity: number;
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState(MENU_CATEGORIES[0]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [addedItems, setAddedItems] = useState<{ [key: string]: boolean }>({});
  const [checkoutMessage, setCheckoutMessage] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const addToCart = (item: { name: string; price: string }) => {
    const priceNum = parseFloat(item.price.replace('$', ''));
    setCart(prev => {
      const existing = prev.find(i => i.name === item.name);
      if (existing) {
        return prev.map(i => i.name === item.name ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { name: item.name, price: priceNum, quantity: 1 }];
    });
    
    setAddedItems(prev => ({ ...prev, [item.name]: true }));
    setTimeout(() => {
      setAddedItems(prev => ({ ...prev, [item.name]: false }));
    }, 2000);

    setToastMessage(`Added ${item.name} to order`);
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }
    toastTimeoutRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const updateQuantity = (name: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.name === name) {
        return { ...item, quantity: Math.max(0, item.quantity + delta) };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-fuse-light text-fuse-black font-sans selection:bg-fuse-primary selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-fuse-light/90 backdrop-blur-md border-b border-fuse-black/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 h-24 flex items-center justify-between">
          <a href="#" className="block w-32 md:w-40">
            <img src={LOGO_URL} alt="Fuse Sushi & Noodles" className="w-full h-auto" referrerPolicy="no-referrer" />
          </a>
          <div className="hidden md:flex items-center space-x-12 text-sm font-medium tracking-widest uppercase">
            <a href="#about" className="hover:text-fuse-primary transition-colors">About</a>
            <a href="#menu" className="hover:text-fuse-primary transition-colors">Menu</a>
            <a href="#gallery" className="hover:text-fuse-primary transition-colors">Gallery</a>
            <a href="#visit" className="hover:text-fuse-primary transition-colors">Visit</a>
          </div>
          <div className="flex items-center space-x-6">
            <button onClick={() => setIsCartOpen(true)} className="relative text-fuse-black hover:text-fuse-primary transition-colors">
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-fuse-secondary text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button className="md:hidden text-fuse-black">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <div className="w-full md:w-1/2 z-10">
          <FadeIn>
            <h1 className="text-6xl md:text-8xl lg:text-[110px] leading-[0.9] font-serif font-light tracking-tight text-fuse-black mb-8">
              Artistry<br />
              <span className="italic text-fuse-primary">in every</span><br />
              Bite.
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-lg md:text-xl text-fuse-black/70 max-w-md mb-10 font-light leading-relaxed">
              Experience the delicate balance of traditional Japanese technique and modern culinary innovation in the heart of Oswego.
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="flex flex-wrap items-center gap-8">
              <a href="https://thefuseny.square.site/" target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-fuse-primary text-white text-sm font-bold tracking-widest uppercase rounded-full hover:bg-fuse-black transition-colors shadow-lg shadow-fuse-primary/20">
                Order Online
              </a>
              <a href="#menu" className="inline-flex items-center space-x-3 text-sm font-semibold tracking-widest uppercase border-b border-fuse-black pb-1 hover:text-fuse-secondary hover:border-fuse-secondary transition-colors group">
                <span>Explore the Menu</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </FadeIn>
        </div>
        <div className="w-full md:w-1/2 relative">
          <FadeIn delay={0.4}>
            <div className="aspect-[4/5] overflow-hidden rounded-2xl relative">
              <div className="absolute inset-0 bg-fuse-primary/10 mix-blend-multiply z-10"></div>
              <img 
                src={IMAGES.hero} 
                alt="Beautiful sushi spread" 
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </div>
          </FadeIn>
          <motion.div 
            initial={{ opacity: 0, rotate: -10, scale: 0.8 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
            className="absolute -bottom-8 -left-8 md:-bottom-12 md:-left-12 bg-white p-6 rounded-full shadow-xl"
          >
            <div className="w-24 h-24 md:w-32 md:h-32 border border-fuse-black/10 rounded-full flex items-center justify-center text-center">
              <span className="font-serif italic text-sm md:text-base text-fuse-secondary">Fresh<br/>Daily</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 md:py-40 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-16 md:gap-24">
          <div className="w-full md:w-5/12 order-2 md:order-1">
            <FadeIn>
              <div className="aspect-square overflow-hidden rounded-full">
                <img 
                  src={IMAGES.about} 
                  alt="Chopsticks holding food" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </FadeIn>
          </div>
          <div className="w-full md:w-7/12 order-1 md:order-2">
            <FadeIn>
              <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-fuse-secondary mb-6">Our Story</h2>
              <h3 className="text-4xl md:text-6xl font-serif font-light leading-tight mb-8">
                A dedication to <span className="italic text-fuse-primary">craft</span> and community.
              </h3>
              <div className="space-y-6 text-fuse-black/70 font-light text-lg leading-relaxed">
                <p>
                  Located in Oswego, NY, Fuse was born from a simple philosophy: to serve exceptional sushi and noodles without pretense. We believe that great food starts with respect for the ingredients.
                </p>
                <p>
                  Our chefs meticulously source the freshest fish and finest produce, transforming them into dishes that are both visually stunning and deeply satisfying. Whether you're joining us for a quick lunch or a celebratory dinner, we invite you to experience our passion for Japanese cuisine.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Interactive Menu Section */}
      <section id="menu" className="py-24 md:py-40">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <FadeIn className="text-center mb-16">
            <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-fuse-secondary mb-4">Curated Selection</h2>
            <h3 className="text-4xl md:text-6xl font-serif font-light">Our Menu</h3>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="flex flex-wrap justify-center gap-6 md:gap-12 mb-16">
              {MENU_CATEGORIES.map(category => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`text-sm md:text-base font-space tracking-widest uppercase pb-2 border-b-2 transition-all duration-300 ${
                    activeCategory === category 
                      ? 'border-fuse-primary text-fuse-primary' 
                      : 'border-transparent text-fuse-black/40 hover:text-fuse-black'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </FadeIn>

          <div className="min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12"
              >
                {MENU_ITEMS.filter(item => item.category === activeCategory).map((item, idx) => (
                  <div key={item.name} className="flex justify-between items-start border-b border-fuse-black/5 pb-6 group">
                    <div className="pr-8 flex-1">
                      <h4 className="font-space text-xl md:text-2xl font-medium text-fuse-black mb-2 group-hover:text-fuse-primary transition-colors">{item.name}</h4>
                      <p className="font-sans text-fuse-black/60 font-light text-sm md:text-base leading-relaxed">{item.description}</p>
                    </div>
                    <div className="flex flex-col items-end shrink-0 gap-3">
                      <span className="font-space text-lg text-fuse-secondary">{item.price}</span>
                      <button 
                        onClick={() => addToCart(item)}
                        className={`flex items-center space-x-2 text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full border transition-all duration-300 ${
                          addedItems[item.name] 
                            ? 'bg-fuse-primary border-fuse-primary text-white' 
                            : 'border-fuse-black/20 text-fuse-black hover:border-fuse-primary hover:text-fuse-primary'
                        }`}
                      >
                        {addedItems[item.name] ? (
                          <>
                            <Check className="w-3 h-3" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3 h-3" />
                            <span>Add</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Gallery Marquee / Grid */}
      <section id="gallery" className="py-24 bg-fuse-black text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
          <FadeIn>
            <h2 className="text-4xl md:text-6xl font-serif font-light">Visual <span className="italic text-fuse-secondary">Taste</span></h2>
          </FadeIn>
        </div>
        
        <div className="flex gap-6 px-6 md:px-12 overflow-x-auto pb-8 snap-x hide-scrollbar">
          <div className="min-w-[80vw] md:min-w-[40vw] aspect-[16/9] snap-center rounded-2xl overflow-hidden">
            <img src={IMAGES.gallery1} alt="Sushi spread" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="min-w-[80vw] md:min-w-[40vw] aspect-[16/9] snap-center rounded-2xl overflow-hidden">
            <img src={IMAGES.gallery2} alt="Sushi spread top down" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="min-w-[80vw] md:min-w-[40vw] aspect-[16/9] snap-center rounded-2xl overflow-hidden">
            <img src={IMAGES.hero} alt="Bowls and sushi" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>
      </section>

      {/* Footer / Visit */}
      <footer id="visit" className="bg-white pt-24 pb-12 border-t border-fuse-black/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-24">
            <FadeIn>
              <img src={LOGO_URL} alt="Fuse Logo" className="w-48 mb-8" referrerPolicy="no-referrer" />
              <p className="text-fuse-black/60 font-light max-w-xs">
                Elevating the sushi experience in Oswego with fresh ingredients and masterful preparation.
              </p>
            </FadeIn>
            
            <FadeIn delay={0.1}>
              <h4 className="text-sm font-bold tracking-widest uppercase mb-6 text-fuse-primary">Visit Us</h4>
              <ul className="space-y-4 text-fuse-black/70 font-light">
                <li className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-fuse-secondary shrink-0 mt-0.5" />
                  <span>123 Main Street<br />Oswego, NY 13126</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-fuse-secondary shrink-0" />
                  <span>(315) 555-0198</span>
                </li>
              </ul>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h4 className="text-sm font-bold tracking-widest uppercase mb-6 text-fuse-primary">Hours</h4>
              <ul className="space-y-4 text-fuse-black/70 font-light">
                <li className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-fuse-secondary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-fuse-black">Tue - Thu</p>
                    <p>11:30 AM - 9:00 PM</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-5 h-5 shrink-0"></div>
                  <div>
                    <p className="font-medium text-fuse-black">Fri - Sat</p>
                    <p>11:30 AM - 10:00 PM</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-5 h-5 shrink-0"></div>
                  <div>
                    <p className="font-medium text-fuse-black">Sun - Mon</p>
                    <p>Closed</p>
                  </div>
                </li>
              </ul>
            </FadeIn>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-fuse-black/10 text-sm text-fuse-black/50 font-light">
            <p>&copy; {new Date().getFullYear()} Fuse Sushi & Noodles. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-fuse-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-fuse-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 50, x: "-50%" }}
            className="fixed bottom-8 left-1/2 z-[100] bg-fuse-black text-white px-6 py-4 rounded-full shadow-2xl flex items-center space-x-4 border border-white/10"
          >
            <div className="bg-fuse-primary rounded-full p-1">
              <Check className="w-3 h-3 text-white" />
            </div>
            <span className="font-medium text-sm whitespace-nowrap">{toastMessage}</span>
            <div className="w-px h-4 bg-white/20 mx-2"></div>
            <button 
              onClick={() => { setIsCartOpen(true); setToastMessage(null); }}
              className="text-fuse-primary hover:text-white text-xs font-bold uppercase tracking-widest transition-colors whitespace-nowrap"
            >
              View Order
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Sidebar */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-fuse-black/40 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full md:w-[400px] bg-white z-[70] shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-fuse-black/10 flex items-center justify-between">
                <h2 className="font-serif text-2xl">Your Order</h2>
                <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-fuse-black/5 rounded-full transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cart.length === 0 ? (
                  <div className="text-center text-fuse-black/50 mt-12">
                    <ShoppingBag className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    <p>Your order is empty.</p>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.name} className="flex justify-between items-center">
                      <div className="flex-1 pr-4">
                        <h4 className="font-medium text-fuse-black">{item.name}</h4>
                        <p className="text-fuse-secondary font-space">${item.price.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center space-x-3 border border-fuse-black/10 rounded-full px-3 py-1">
                        <button onClick={() => updateQuantity(item.name, -1)} className="text-fuse-black/50 hover:text-fuse-black transition-colors">
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-space text-sm w-4 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.name, 1)} className="text-fuse-black/50 hover:text-fuse-black transition-colors">
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 border-t border-fuse-black/10 bg-fuse-light/50">
                  <div className="flex justify-between items-center mb-6">
                    <span className="font-medium">Subtotal</span>
                    <span className="font-space text-xl font-medium">${cartTotal.toFixed(2)}</span>
                  </div>
                  
                  {checkoutMessage && (
                    <div className="mb-4 p-3 bg-fuse-secondary/10 text-fuse-secondary text-xs rounded-lg border border-fuse-secondary/20 leading-relaxed">
                      {checkoutMessage}
                    </div>
                  )}
                  
                  <button 
                    onClick={() => {
                      setCheckoutMessage("Note: Direct cart transfer requires Square API integration and Item IDs. Redirecting to the Square store...");
                      setTimeout(() => {
                        window.open("https://thefuseny.square.site/", "_blank");
                        setCheckoutMessage("");
                      }, 3500);
                    }}
                    className="block w-full py-4 bg-fuse-primary text-white text-center text-sm font-bold tracking-widest uppercase rounded-full hover:bg-fuse-black transition-colors"
                  >
                    Checkout Online
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
