import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Globe, 
  MessageCircle, 
  User as UserIcon, 
  MapPin, 
  Heart, 
  ArrowLeft, 
  Send, 
  Plus, 
  Check, 
  Smile,
  Search,
  Menu,
  X,
  Clock,
  Filter,
  ChevronRight,
  Sparkles,
  Coffee,
  Compass,
  Utensils,
  Music,
  Users,
  Star
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import { MOCK_USERS, MOCK_MESSAGES, MOOD_MAP, CULTURES_INFO, SPECIALTIES_INFO } from "./mockData";

// --- Types ---
type Screen = 'home' | 'profiles' | 'profile' | 'chat' | 'create';

interface FilterState {
  mood: string | null;
  culture: string | null;
  specialty: string | null;
}

// --- Components ---

const Tooltip = ({ text, children }: { text: string, children: React.ReactNode }) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div 
      className="relative inline-block w-full"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      onTouchStart={() => setIsVisible(true)}
      onTouchEnd={() => setTimeout(() => setIsVisible(false), 2000)}
    >
      {children}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-48 p-3 bg-brand-earth text-white text-xs rounded-2xl shadow-xl z-50 pointer-events-none text-center font-sans font-normal leading-relaxed"
          >
            {text}
            <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-brand-earth" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Navbar = ({ onViewChange, currentView }: { onViewChange: (v: Screen) => void, currentView: Screen }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-brand-cream/80 backdrop-blur-md border-b border-brand-olive/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => onViewChange('home')}
          >
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center overflow-hidden shadow-lg shadow-brand-olive/20">
              <img 
                src="https://res.cloudinary.com/dn4ouiabs/image/upload/v1775731965/generated-image-removebg-preview_hj5grf.png" 
                alt="Logo" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="font-sans text-2xl font-semibold text-brand-olive tracking-tight">
              Voisin D’ailleurs
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => onViewChange('home')} className="text-sm font-semibold uppercase tracking-widest hover:text-brand-terracotta transition-colors">Explorer</button>
            <button onClick={() => onViewChange('create')} className="text-sm font-semibold uppercase tracking-widest hover:text-brand-terracotta transition-colors">Become a Host</button>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={() => onViewChange('chat')}
              className={cn("p-2 rounded-full transition-colors", currentView === 'chat' ? "bg-brand-olive text-white" : "hover:bg-brand-olive/5")}
            >
              <MessageCircle size={20} />
            </button>
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-brand-olive/20 cursor-pointer">
              <img src="https://picsum.photos/seed/me/100/100" alt="Me" className="w-full h-full object-cover" />
            </div>
          </div>

          <button className="md:hidden text-brand-olive" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-brand-olive/10 overflow-hidden"
          >
            <div className="p-6 space-y-6">
              <button onClick={() => { onViewChange('home'); setIsOpen(false); }} className="block w-full text-left text-xl font-semibold">Explorer</button>
              <button onClick={() => { onViewChange('create'); setIsOpen(false); }} className="block w-full text-left text-xl font-semibold">Become a Host</button>
              <div className="pt-4 border-t border-brand-olive/10 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-brand-olive/20">
                  <img src="https://picsum.photos/seed/me/100/100" alt="Me" className="w-full h-full object-cover" />
                </div>
                <span className="font-medium">My Profile</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const HomeScreen = ({ onFilter }: { onFilter: (filters: FilterState) => void }) => {
  const moods = [
    { id: 'chill', label: 'Chill 🧘', icon: Coffee },
    { id: 'explore', label: 'Explore 🌍', icon: Compass },
    { id: 'eat', label: 'Eat 🍝', icon: Utensils },
    { id: 'goOut', label: 'Go Out 🎉', icon: Music },
    { id: 'meet', label: 'Meet 🤝', icon: Users },
  ];

  const cultures = [
    { id: 'italian', label: 'Italian 🇮🇹', image: 'https://picsum.photos/seed/italy/400/300' },
    { id: 'japanese', label: 'Japanese 🇯🇵', image: 'https://picsum.photos/seed/japan/400/300' },
    { id: 'moroccan', label: 'Moroccan 🇲🇦', image: 'https://picsum.photos/seed/morocco/400/300' },
    { id: 'brazilian', label: 'Brazilian 🇧🇷', image: 'https://picsum.photos/seed/brazil/400/300' },
    { id: 'french', label: 'French 🇫🇷', image: 'https://picsum.photos/seed/france/400/300' },
    { id: 'portuguese', label: 'Portuguese 🇵🇹', image: 'https://picsum.photos/seed/portugal/400/300' },
    { id: 'indian', label: 'Indian 🇮🇳', image: 'https://picsum.photos/seed/india/400/300' },
    { id: 'mexican', label: 'Mexican 🇲🇽', image: 'https://picsum.photos/seed/mexico/400/300' },
    { id: 'thai', label: 'Thai 🇹🇭', image: 'https://picsum.photos/seed/thailand/400/300' },
    { id: 'south african', label: 'South African 🇿🇦', image: 'https://picsum.photos/seed/southafrica/400/300' },
  ];

  const specialties = [
    { id: 'pasta', label: 'Homemade Pasta 🍝', image: 'https://picsum.photos/seed/pasta/400/300' },
    { id: 'sushi', label: 'Sushi 🍣', image: 'https://picsum.photos/seed/sushi/400/300' },
    { id: 'tea ceremony', label: 'Tea Ceremony 🍵', image: 'https://picsum.photos/seed/tea/400/300' },
    { id: 'street food', label: 'Street Food 🌮', image: 'https://picsum.photos/seed/taco/400/300' },
    { id: 'curry workshop', label: 'Curry Workshop 🍛', image: 'https://picsum.photos/seed/curry/400/300' },
    { id: 'taco tour', label: 'Taco Tour 🌮', image: 'https://picsum.photos/seed/tacos/400/300' },
    { id: 'floating market', label: 'Floating Market 🛶', image: 'https://picsum.photos/seed/market/400/300' },
    { id: 'wine tasting', label: 'Wine Tasting 🍷', image: 'https://picsum.photos/seed/wine/400/300' },
  ];

  return (
    <div className="space-y-16 pb-20">
      {/* 1. HERO SECTION */}
      <section className="relative h-[450px] flex items-center justify-center text-center px-4 overflow-hidden rounded-[48px] shadow-2xl">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/travel-hero/1920/1080" 
            className="w-full h-full object-cover brightness-50" 
            alt="Hero Background"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-olive/40" />
        </div>
        <div className="relative z-10 space-y-6 max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-sans font-semibold text-white leading-tight"
          >
            Meet the world <br /> through <span className="italic text-brand-terracotta">people</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/90 font-normal"
          >
            Live real moments with locals
          </motion.p>
          <motion.button 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="btn-primary px-10 py-4 text-lg"
            onClick={() => onFilter({ mood: null, culture: null, specialty: null })}
          >
            Start exploring
          </motion.button>
        </div>
      </section>

      {/* 2. MOOD SELECTOR */}
      <section className="space-y-6">
        <h2 className="text-3xl font-sans font-semibold px-2">What do you feel like today?</h2>
        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar -mx-4 px-4">
          {moods.map((mood) => (
            <motion.button
              key={mood.id}
              whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onFilter({ mood: mood.id, culture: null, specialty: null })}
              className="flex-shrink-0 px-8 py-5 rounded-[32px] bg-white border border-brand-olive/10 text-brand-earth hover:border-brand-olive/30 transition-all flex items-center gap-3 group"
            >
              <mood.icon size={24} className="text-brand-terracotta group-hover:scale-110 transition-transform" />
              <span className="font-medium text-lg whitespace-nowrap">{mood.label}</span>
            </motion.button>
          ))}
        </div>
      </section>

      {/* 3. EXPLORE CULTURES */}
      <section className="space-y-6">
        <h2 className="text-3xl font-sans font-semibold px-2">Explore cultures</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {cultures.map((culture) => (
            <Tooltip key={culture.id} text={CULTURES_INFO[culture.id as keyof typeof CULTURES_INFO]}>
              <motion.button
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onFilter({ mood: null, culture: culture.id, specialty: null })}
                className="relative h-40 w-full rounded-[32px] overflow-hidden group transition-all hover:shadow-2xl"
              >
                <img src={culture.image} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt={culture.label} />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center p-4 text-center group-hover:bg-black/20 transition-colors">
                  <span className="text-white font-sans font-medium text-xl leading-tight">{culture.label}</span>
                </div>
              </motion.button>
            </Tooltip>
          ))}
        </div>
      </section>

      {/* 4. LOCAL SPECIALTIES */}
      <section className="space-y-6">
        <h2 className="text-3xl font-sans font-semibold px-2">Try something local</h2>
        <div className="flex gap-8 overflow-x-auto pb-6 no-scrollbar -mx-4 px-4">
          {specialties.map((spec) => (
            <Tooltip key={spec.id} text={SPECIALTIES_INFO[spec.id as keyof typeof SPECIALTIES_INFO]}>
              <motion.button
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onFilter({ mood: null, culture: null, specialty: spec.id })}
                className="flex-shrink-0 w-64 space-y-4 text-left group"
              >
                <div className="relative h-48 rounded-[40px] overflow-hidden shadow-xl">
                  <img src={spec.image} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt={spec.label} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <p className="font-sans font-normal text-xl px-4 group-hover:text-brand-terracotta transition-colors">{spec.label}</p>
              </motion.button>
            </Tooltip>
          ))}
        </div>
      </section>
    </div>
  );
};

const ProfilesList = ({ filters, onSelectUser }: { filters: FilterState, onSelectUser: (user: any) => void }) => {
  const filteredUsers = MOCK_USERS.filter(user => {
    if (filters.mood) {
      const moodTags = MOOD_MAP[filters.mood as keyof typeof MOOD_MAP];
      return user.vibes.includes(filters.mood) || user.interests.some(tag => moodTags.includes(tag));
    }
    if (filters.culture) return user.culture === filters.culture;
    if (filters.specialty) return user.specialty === filters.specialty;
    return true;
  });

  const displayUsers = filteredUsers.length > 0 ? filteredUsers : MOCK_USERS.slice(0, 3);

  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <h2 className="text-4xl font-sans font-semibold">
          {filteredUsers.length > 0 ? "People you should meet" : "Hidden gems for you"}
        </h2>
        {filteredUsers.length === 0 && (
          <p className="text-brand-earth/60 italic">No exact match, but you might love these neighbors from elsewhere.</p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {displayUsers.map((user, index) => (
          <motion.div
            key={user.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="card-organic group hover:shadow-2xl transition-all cursor-pointer overflow-hidden"
            onClick={() => onSelectUser(user)}
          >
            <div className="relative aspect-[4/5] -m-6 mb-6 overflow-hidden">
              <img 
                src={user.profilePicture} 
                alt={user.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-3xl font-sans font-semibold">{user.name}, {user.city}</h3>
                <p className="flex items-center gap-1 text-sm opacity-90">
                  <MapPin size={16} className="text-brand-terracotta" /> {user.city}
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex flex-wrap gap-2">
                {user.interests.slice(0, 3).map(interest => (
                  <span key={interest} className="text-[10px] uppercase tracking-widest font-bold bg-brand-olive/5 text-brand-olive px-4 py-1.5 rounded-full">
                    {interest}
                  </span>
                ))}
              </div>
              
              <div className="p-5 bg-brand-olive/5 rounded-3xl space-y-2 border border-brand-olive/5">
                <p className="text-[10px] font-bold uppercase tracking-widest text-brand-terracotta flex items-center gap-1">
                  <Sparkles size={12} /> Why you match
                </p>
                <p className="text-sm text-brand-earth/80 italic leading-relaxed">
                  "{user.whyMatch || user.matchReason}"
                </p>
              </div>

              <motion.button 
                whileTap={{ scale: 0.95 }}
                className="btn-primary w-full py-4 flex items-center justify-center gap-2 text-lg shadow-lg"
              >
                Meet {user.name}
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const ProfileScreen = ({ user, onMessage }: { user: any, onMessage: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="max-w-4xl mx-auto pb-20"
    >
      <div className="grid md:grid-cols-2 gap-16">
        <div className="space-y-8">
          <div className="aspect-[3/4] rounded-[56px] overflow-hidden shadow-2xl relative">
            <img src={user.profilePicture} className="w-full h-full object-cover" referrerPolicy="no-referrer" alt={user.name} />
            <div className="absolute top-8 right-8 bg-brand-terracotta text-white text-xs font-bold uppercase tracking-widest px-6 py-2.5 rounded-full shadow-xl">
              Live my life
            </div>
          </div>
          <div className="flex gap-4">
            {user.vibes.map((vibe: string) => (
              <div key={vibe} className="flex-1 bg-white border border-brand-olive/10 p-5 rounded-[32px] text-center shadow-sm">
                <span className="block text-sm font-bold text-brand-olive uppercase tracking-widest">{vibe}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-10 py-6">
          <div className="space-y-3">
            <h2 className="text-6xl font-sans font-semibold">{user.name}, {user.age}</h2>
            <p className="text-2xl text-brand-earth/60 flex items-center gap-2">
              <MapPin className="text-brand-terracotta" size={24} /> {user.city}
            </p>
          </div>

          <div className="p-8 bg-brand-olive/5 rounded-[48px] space-y-6 border border-brand-olive/10 shadow-inner">
            <h4 className="text-sm font-bold uppercase tracking-widest text-brand-terracotta flex items-center gap-2">
              <Sparkles size={18} /> Why you match
            </h4>
            <p className="text-xl text-brand-earth/80 italic leading-relaxed">
              "{user.whyMatch || user.matchReason}"
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-widest text-brand-olive">About</h4>
            <p className="text-xl text-brand-earth/80 leading-relaxed font-normal italic">
              "{user.bio}"
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-widest text-brand-olive">Interests</h4>
            <div className="flex flex-wrap gap-3">
              {user.interests.map((interest: string) => (
                <span key={interest} className="px-6 py-3 bg-brand-terracotta/5 text-brand-terracotta rounded-full font-medium text-lg border border-brand-terracotta/10">
                  {interest}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4 pt-6">
            <button 
              onClick={onMessage}
              className="btn-primary w-full py-6 text-2xl flex items-center justify-center gap-4 shadow-2xl"
            >
              <MessageCircle size={28} /> Message {user.name}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const ChatScreen = ({ user }: { user: any }) => {
  const [messages, setMessages] = useState(MOCK_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    const newMsg = { id: Date.now().toString(), sender: 'Me', text: input, timestamp: 'Now' };
    setMessages([...messages, newMsg]);
    setInput("");
    
    // Simulation of response
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { 
        id: (Date.now() + 1).toString(), 
        sender: user.name, 
        text: "That sounds like a plan! Can't wait to meet you.", 
        timestamp: 'Just now' 
      }]);
    }, 2500);
  };

  return (
    <div className="max-w-2xl mx-auto h-[750px] flex flex-col bg-white rounded-[56px] shadow-2xl overflow-hidden border border-brand-olive/10">
      <div className="p-8 bg-brand-cream border-b border-brand-olive/10 flex items-center gap-5">
        <div className="relative">
          <img src={user.profilePicture} className="w-16 h-16 rounded-full object-cover border-2 border-brand-olive/20 shadow-md" referrerPolicy="no-referrer" alt={user.name} />
          <div className="absolute bottom-0 right-0 w-5 h-5 bg-green-500 border-2 border-white rounded-full shadow-sm" />
        </div>
        <div>
          <h3 className="font-sans text-2xl font-semibold">{user.name}</h3>
          <p className="text-[10px] text-brand-olive font-bold uppercase tracking-widest flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-brand-olive rounded-full animate-pulse" /> Active now
          </p>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-8 no-scrollbar bg-brand-cream/10">
        {messages.map((msg) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={msg.id} 
            className={cn("flex", msg.sender === 'Me' ? "justify-end" : "justify-start")}
          >
            <div className={cn(
              "max-w-[80%] p-6 rounded-[40px] text-lg leading-relaxed shadow-sm",
              msg.sender === 'Me' 
                ? "bg-brand-olive text-white rounded-tr-none" 
                : "bg-white text-brand-earth rounded-tl-none border border-brand-olive/5"
            )}>
              {msg.text}
              <span className={cn("block text-[10px] mt-3 opacity-50 font-bold uppercase tracking-widest", msg.sender === 'Me' ? "text-right" : "text-left")}>
                {msg.timestamp}
              </span>
            </div>
          </motion.div>
        ))}
        {isTyping && (
          <div className="flex flex-col gap-2">
            <div className="flex justify-start">
              <div className="bg-white p-5 rounded-full flex gap-1.5 shadow-sm border border-brand-olive/5">
                <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1 }} className="w-2.5 h-2.5 bg-brand-olive rounded-full" />
                <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-2.5 h-2.5 bg-brand-olive rounded-full" />
                <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-2.5 h-2.5 bg-brand-olive rounded-full" />
              </div>
            </div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-brand-olive ml-4 animate-pulse">
              {user.name} is typing...
            </p>
          </div>
        )}
      </div>

      <form onSubmit={handleSend} className="p-8 bg-white border-t border-brand-olive/10 flex gap-4">
        <div className="flex-1 relative">
          <input 
            type="text" 
            placeholder="Type a message..." 
            className="w-full bg-brand-cream/50 p-6 pr-16 rounded-[32px] border border-brand-olive/10 focus:ring-2 focus:ring-brand-olive outline-none transition-all text-lg"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="button" className="absolute right-5 top-1/2 -translate-y-1/2 text-brand-olive/40 hover:text-brand-olive transition-colors">
            <Smile size={28} />
          </button>
        </div>
        <button type="submit" className="bg-brand-olive text-white p-6 rounded-[32px] hover:scale-105 transition-transform shadow-xl shadow-brand-olive/20">
          <Send size={28} />
        </button>
      </form>
    </div>
  );
};

const CreateExperienceScreen = ({ onPublish }: { onPublish: () => void }) => {
  const [published, setPublished] = useState(false);

  if (published) {
    return (
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="max-w-xl mx-auto text-center py-24 space-y-10"
      >
        <div className="w-40 h-40 bg-brand-olive text-white rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-brand-olive/30">
          <motion.div
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", damping: 10, stiffness: 100 }}
          >
            <Check size={80} />
          </motion.div>
        </div>
        <div className="space-y-4">
          <h2 className="text-6xl font-sans font-semibold">Your experience is live 🎉</h2>
          <p className="text-2xl text-brand-earth/60 font-normal">Your neighbors from elsewhere can now find your amazing world.</p>
        </div>
        <button onClick={onPublish} className="btn-primary px-20 py-5 text-2xl shadow-2xl shadow-brand-olive/20">Back to Home</button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-[64px] shadow-2xl p-14 border border-brand-olive/10">
      <div className="text-center space-y-4 mb-14">
        <h2 className="text-5xl font-sans font-semibold">Share your world</h2>
        <p className="text-xl text-brand-earth/60 font-normal">Help others live real moments in your city</p>
      </div>
      <form className="space-y-10" onSubmit={(e) => { e.preventDefault(); setPublished(true); }}>
        <div className="space-y-4">
          <label className="text-sm font-bold uppercase tracking-widest text-brand-olive ml-2">Title</label>
          <input type="text" placeholder="e.g., Secret Jazz Night in Tokyo" className="w-full p-6 rounded-[32px] bg-brand-cream/30 border border-brand-olive/10 outline-none focus:ring-2 focus:ring-brand-olive transition-all text-lg" required />
        </div>
        <div className="space-y-4">
          <label className="text-sm font-bold uppercase tracking-widest text-brand-olive ml-2">Description</label>
          <textarea placeholder="Tell us about the experience..." className="w-full p-6 rounded-[32px] bg-brand-cream/30 border border-brand-olive/10 outline-none focus:ring-2 focus:ring-brand-olive h-48 resize-none transition-all text-lg" required />
        </div>
        <div className="grid grid-cols-2 gap-8">
          <div className="space-y-4">
            <label className="text-sm font-bold uppercase tracking-widest text-brand-olive ml-2 flex items-center gap-2"><Clock size={16} /> Duration</label>
            <input type="text" placeholder="e.g., 3 hours" className="w-full p-6 rounded-[32px] bg-brand-cream/30 border border-brand-olive/10 outline-none focus:ring-2 focus:ring-brand-olive transition-all text-lg" />
          </div>
          <div className="space-y-4">
            <label className="text-sm font-bold uppercase tracking-widest text-brand-olive ml-2 flex items-center gap-2"><Filter size={16} /> Type</label>
            <select className="w-full p-6 rounded-[32px] bg-brand-cream/30 border border-brand-olive/10 outline-none focus:ring-2 focus:ring-brand-olive transition-all appearance-none text-lg">
              <option>Cultural</option>
              <option>Food</option>
              <option>Adventure</option>
              <option>Chill</option>
            </select>
          </div>
        </div>
        <button type="submit" className="btn-primary w-full py-6 text-2xl shadow-2xl shadow-brand-olive/20 mt-6">Publish Experience</button>
      </form>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [view, setView] = useState<Screen>('home');
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [filters, setFilters] = useState<FilterState>({ mood: null, culture: null, specialty: null });

  const handleFilter = (newFilters: FilterState) => {
    setFilters(newFilters);
    setView('profiles');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectUser = (user: any) => {
    setSelectedUser(user);
    setView('profile');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMessage = () => {
    setView('chat');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewChange = (newView: Screen) => {
    setView(newView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-brand-cream pb-32 md:pb-0">
      <Navbar onViewChange={handleViewChange} currentView={view} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <HomeScreen onFilter={handleFilter} />
            </motion.div>
          )}
          {view === 'profiles' && (
            <motion.div key="profiles" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="mb-12">
                <button onClick={() => handleViewChange('home')} className="flex items-center gap-2 text-brand-earth/60 hover:text-brand-earth transition-colors text-xl font-medium">
                  <ArrowLeft size={28} /> Back to explorer
                </button>
              </div>
              <ProfilesList filters={filters} onSelectUser={handleSelectUser} />
            </motion.div>
          )}
          {view === 'profile' && selectedUser && (
            <motion.div key="profile" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="mb-12">
                <button onClick={() => handleViewChange('profiles')} className="flex items-center gap-2 text-brand-earth/60 hover:text-brand-earth transition-colors text-xl font-medium">
                  <ArrowLeft size={28} /> Back to matching
                </button>
              </div>
              <ProfileScreen user={selectedUser} onMessage={handleMessage} />
            </motion.div>
          )}
          {view === 'chat' && selectedUser && (
            <motion.div key="chat" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="mb-12">
                <button onClick={() => handleViewChange('profile')} className="flex items-center gap-2 text-brand-earth/60 hover:text-brand-earth transition-colors text-xl font-medium">
                  <ArrowLeft size={28} /> Back to profile
                </button>
              </div>
              <ChatScreen user={selectedUser} />
            </motion.div>
          )}
          {view === 'create' && (
            <motion.div key="create" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <CreateExperienceScreen onPublish={() => handleViewChange('home')} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Mobile Bottom Nav */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-white/90 backdrop-blur-2xl border border-brand-olive/10 rounded-[48px] px-12 py-6 shadow-[0_25px_60px_rgba(0,0,0,0.15)] flex items-center gap-14 md:hidden">
        <button onClick={() => handleViewChange('home')} className={cn("transition-all duration-300 w-10 h-10 rounded-lg overflow-hidden", view === 'home' || view === 'profiles' ? "scale-125 ring-2 ring-brand-olive" : "opacity-50 hover:opacity-100")}>
          <img 
            src="https://res.cloudinary.com/dn4ouiabs/image/upload/v1775731965/generated-image-removebg-preview_hj5grf.png" 
            alt="Home" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </button>
        <button onClick={() => handleViewChange('create')} className={cn("transition-all duration-300", view === 'create' ? "text-brand-olive scale-125" : "text-brand-earth/30 hover:text-brand-earth/60")}>
          <Plus size={36} />
        </button>
        <button onClick={() => { if(selectedUser) handleViewChange('chat'); else handleViewChange('home'); }} className={cn("transition-all duration-300", view === 'chat' ? "text-brand-olive scale-125" : "text-brand-earth/30 hover:text-brand-earth/60")}>
          <MessageCircle size={36} />
        </button>
        <button className="text-brand-earth/30">
          <UserIcon size={36} />
        </button>
      </div>

      <footer className="hidden md:block bg-brand-earth text-brand-cream py-32 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="flex items-center justify-center gap-4 text-4xl font-sans italic opacity-90">
            <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://res.cloudinary.com/dn4ouiabs/image/upload/v1775731965/generated-image-removebg-preview_hj5grf.png" 
                alt="Logo" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            "Where strangers become locals."
          </div>
          <div className="w-24 h-1 bg-brand-terracotta/30 mx-auto rounded-full" />
          <p className="text-sm opacity-40 tracking-[0.2em] uppercase font-bold">© 2026 Voisin D’ailleurs Interactive Demo</p>
        </div>
      </footer>
    </div>
  );
}
