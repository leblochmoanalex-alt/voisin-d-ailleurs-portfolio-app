import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Heart, MessageCircle, MapPin, Globe } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { db, auth, handleFirestoreError, OperationType } from "../firebase";
import { collection, query, where, getDocs, limit } from "firebase/firestore";

interface UserProfile {
  uid: string;
  name: string;
  age: number;
  city: string;
  bio: string;
  languages: string[];
  interests: string[];
  vibes: string[];
  profilePicture: string;
  isHost: boolean;
}

export function Matching({ currentUser }: { currentUser: UserProfile }) {
  const [matches, setMatches] = useState<(UserProfile & { score: number })[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const usersRef = collection(db, "users");
        const q = query(usersRef, where("uid", "!=", currentUser.uid), limit(20));
        const snapshot = await getDocs(q);
        
        const scoredMatches = snapshot.docs.map(doc => {
          const data = doc.data() as UserProfile;
          let score = 0;
          
          // Scoring Algorithm
          // +3 per shared interest
          currentUser.interests.forEach(interest => {
            if (data.interests?.includes(interest)) score += 3;
          });
          
          // +5 per shared language
          currentUser.languages.forEach(lang => {
            if (data.languages?.includes(lang)) score += 5;
          });
          
          // +2 per shared vibe
          currentUser.vibes.forEach(vibe => {
            if (data.vibes?.includes(vibe)) score += 2;
          });
          
          // +1 if same city
          if (data.city === currentUser.city) score += 1;
          
          return { ...data, score };
        });

        // Sort by score descending
        setMatches(scoredMatches.sort((a, b) => b.score - a.score));
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, "users");
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, [currentUser]);

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-olive"></div></div>;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-serif">People you should meet</h2>
        <p className="text-brand-earth/40 text-sm">Based on your cultural compatibility</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {matches.map((match, index) => (
          <motion.div
            key={match.uid}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="card-organic group hover:shadow-xl transition-all"
          >
            <div className="flex gap-4 mb-4">
              <div className="relative">
                <img 
                  src={match.profilePicture || "https://picsum.photos/seed/user/200/200"} 
                  alt={match.name} 
                  className="w-20 h-20 rounded-2xl object-cover border-2 border-brand-olive/10"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-2 -right-2 bg-brand-terracotta text-white text-[10px] font-bold px-2 py-1 rounded-lg">
                  {match.score} pts
                </div>
              </div>
              <div>
                <h3 className="text-xl font-serif">{match.name}, {match.age}</h3>
                <p className="text-brand-earth/60 text-sm flex items-center gap-1">
                  <MapPin size={14} /> {match.city}
                </p>
                <div className="flex gap-1 mt-2">
                  {match.vibes?.slice(0, 2).map(vibe => (
                    <span key={vibe} className="text-[10px] bg-brand-olive/5 text-brand-olive px-2 py-0.5 rounded-full font-bold uppercase">
                      {vibe}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <p className="text-sm text-brand-earth/70 line-clamp-2 mb-4 italic">
              "{match.bio || "No bio yet..."}"
            </p>

            <div className="flex flex-wrap gap-1 mb-6">
              {match.interests?.slice(0, 3).map(interest => (
                <span key={interest} className="text-[10px] border border-brand-olive/10 px-2 py-0.5 rounded-full">
                  {interest}
                </span>
              ))}
            </div>

            <div className="flex gap-2">
              <button className="btn-primary flex-1 py-2 flex items-center justify-center gap-2 text-sm">
                <MessageCircle size={16} /> Meet
              </button>
              <button className="btn-secondary p-2 rounded-full">
                <Heart size={16} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
