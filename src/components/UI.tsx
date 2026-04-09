import { motion } from "motion/react";
import { Search, User, MessageCircle, Heart, Home, Compass, MapPin, Globe, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/src/lib/utils";
import { auth } from "../firebase";
import { signInWithPopup, GoogleAuthProvider, onAuthStateChanged, signOut, User as FirebaseUser } from "firebase/auth";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<FirebaseUser | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-brand-cream/80 backdrop-blur-md border-b border-brand-olive/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-olive rounded-xl flex items-center justify-center text-white">
              <Globe size={24} />
            </div>
            <span className="font-serif text-2xl font-bold text-brand-olive tracking-tight">
              Voisin D’ailleurs
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium hover:text-brand-terracotta transition-colors">Experiences</a>
            <a href="#" className="text-sm font-medium hover:text-brand-terracotta transition-colors">Become a Host</a>
            <a href="#" className="text-sm font-medium hover:text-brand-terracotta transition-colors">Community</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <>
                <button className="p-2 hover:bg-brand-olive/5 rounded-full transition-colors">
                  <MessageCircle size={20} />
                </button>
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-2 pl-2 pr-4 py-2 border border-brand-olive/20 rounded-full hover:shadow-md transition-all"
                >
                  <Menu size={18} />
                  <div className="w-8 h-8 rounded-full overflow-hidden border border-brand-olive/20">
                    <img src={user.photoURL || ""} alt={user.displayName || ""} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                </button>
              </>
            ) : (
              <button onClick={handleLogin} className="btn-primary py-2 px-6 text-sm">
                Sign In
              </button>
            )}
          </div>

          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-brand-olive/10 p-4 space-y-4"
        >
          <a href="#" className="block text-lg font-serif">Experiences</a>
          <a href="#" className="block text-lg font-serif">Become a Host</a>
          <a href="#" className="block text-lg font-serif">Community</a>
          <div className="pt-4 border-t border-brand-olive/10 flex gap-4">
            <button className="btn-primary flex-1">Login</button>
            <button className="btn-secondary flex-1">Sign Up</button>
          </div>
        </motion.div>
      )}
    </nav>
  );
}

export function Hero() {
  return (
    <section className="relative h-[80vh] flex items-center justify-center overflow-hidden px-4">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&q=80&w=2000" 
          alt="Local dinner" 
          className="w-full h-full object-cover brightness-75"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-brand-cream"></div>
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl text-white mb-6 leading-tight"
        >
          Where strangers <br />
          <span className="italic font-light">become locals.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-white/90 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-light"
        >
          Live with locals, share daily life, and participate in authentic cultural experiences anywhere in the world.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-white p-2 rounded-full shadow-2xl flex flex-col md:flex-row items-center gap-2 max-w-3xl mx-auto"
        >
          <div className="flex-1 flex items-center gap-3 px-6 py-3 border-b md:border-b-0 md:border-r border-gray-100 w-full">
            <MapPin className="text-brand-terracotta" size={20} />
            <input 
              type="text" 
              placeholder="Where are you going?" 
              className="bg-transparent border-none focus:ring-0 w-full text-brand-earth placeholder:text-brand-earth/40"
            />
          </div>
          <div className="flex-1 flex items-center gap-3 px-6 py-3 w-full">
            <Compass className="text-brand-terracotta" size={20} />
            <select className="bg-transparent border-none focus:ring-0 w-full text-brand-earth appearance-none">
              <option>Any experience</option>
              <option>Immersive Stay</option>
              <option>Cultural Activity</option>
              <option>Volunteering</option>
            </select>
          </div>
          <button className="btn-primary w-full md:w-auto px-10">
            Search
          </button>
        </motion.div>
      </div>
    </section>
  );
}

export function ExperienceCard({ title, location, price, category, image, hostName, hostImage, compatibilityScore = 92 }: any) {
  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className="group cursor-pointer"
    >
      <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden mb-4 shadow-sm">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 flex flex-col gap-2 items-end">
          <button className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-brand-terracotta transition-all">
            <Heart size={20} />
          </button>
          <div className="px-2 py-1 bg-brand-terracotta text-white text-[10px] font-bold rounded-lg shadow-lg">
            {compatibilityScore}% Match
          </div>
        </div>
        <div className="absolute bottom-4 left-4">
          <span className="px-3 py-1 bg-brand-cream/90 backdrop-blur-sm text-brand-olive text-xs font-bold uppercase tracking-wider rounded-full">
            {category}
          </span>
        </div>
      </div>
      
      <div className="px-2">
        <div className="flex justify-between items-start mb-1">
          <h3 className="text-xl font-serif text-brand-earth leading-tight">{title}</h3>
          <div className="flex items-center gap-1">
            <span className="text-sm font-bold">★</span>
            <span className="text-sm">4.9</span>
          </div>
        </div>
        <p className="text-brand-earth/60 text-sm mb-3 flex items-center gap-1">
          <MapPin size={14} /> {location}
        </p>
        
        <div className="flex justify-between items-center">
          <p className="font-medium">
            <span className="text-lg font-bold text-brand-terracotta">${price}</span>
            <span className="text-brand-earth/40 text-sm"> / night</span>
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-brand-earth/60 italic">with {hostName}</span>
            <img src={hostImage} className="w-6 h-6 rounded-full object-cover border border-brand-olive/20" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
