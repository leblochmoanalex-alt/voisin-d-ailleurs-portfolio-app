import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, ArrowLeft, Camera, Check } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { LANGUAGES, INTERESTS, VIBES } from "../constants";
import { db, auth, handleFirestoreError, OperationType } from "../firebase";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";

interface OnboardingProps {
  onComplete: () => void;
}

export function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: auth.currentUser?.displayName || "",
    age: "",
    city: "",
    languages: [] as string[],
    interests: [] as string[],
    vibes: [] as string[],
    bio: "",
    profilePicture: auth.currentUser?.photoURL || "",
    isHost: false,
  });

  const totalSteps = 7;

  const nextStep = () => setStep((s) => Math.min(s + 1, totalSteps));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const toggleItem = (list: string[], item: string) => {
    return list.includes(item) ? list.filter((i) => i !== item) : [...list, item];
  };

  const handleFinish = async () => {
    if (!auth.currentUser) return;
    
    try {
      const userRef = doc(db, "users", auth.currentUser.uid);
      await setDoc(userRef, {
        ...formData,
        uid: auth.currentUser.uid,
        email: auth.currentUser.email,
        age: parseInt(formData.age),
        createdAt: serverTimestamp(),
      });
      onComplete();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${auth.currentUser.uid}`);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-serif">Welcome! What's your name and age?</h2>
            <div className="space-y-4">
              <input 
                type="text" 
                placeholder="Full Name" 
                className="w-full p-4 rounded-2xl border border-brand-olive/20 focus:ring-2 focus:ring-brand-olive outline-none"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              <input 
                type="number" 
                placeholder="Age" 
                className="w-full p-4 rounded-2xl border border-brand-olive/20 focus:ring-2 focus:ring-brand-olive outline-none"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
              />
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-serif">Where are you from?</h2>
            <input 
              type="text" 
              placeholder="City, Country" 
              className="w-full p-4 rounded-2xl border border-brand-olive/20 focus:ring-2 focus:ring-brand-olive outline-none"
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            />
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-serif">What languages do you speak?</h2>
            <div className="flex flex-wrap gap-2">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang}
                  onClick={() => setFormData({ ...formData, languages: toggleItem(formData.languages, lang) })}
                  className={cn(
                    "px-4 py-2 rounded-full border transition-all",
                    formData.languages.includes(lang) ? "bg-brand-olive text-white border-brand-olive" : "bg-white border-brand-olive/20"
                  )}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-serif">What are your interests?</h2>
            <div className="flex flex-wrap gap-2">
              {INTERESTS.map((interest) => (
                <button
                  key={interest}
                  onClick={() => setFormData({ ...formData, interests: toggleItem(formData.interests, interest) })}
                  className={cn(
                    "px-4 py-2 rounded-full border transition-all",
                    formData.interests.includes(interest) ? "bg-brand-terracotta text-white border-brand-terracotta" : "bg-white border-brand-olive/20"
                  )}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>
        );
      case 5:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-serif">What's your vibe?</h2>
            <div className="grid grid-cols-2 gap-4">
              {VIBES.map((vibe) => (
                <button
                  key={vibe.id}
                  onClick={() => setFormData({ ...formData, vibes: toggleItem(formData.vibes, vibe.id) })}
                  className={cn(
                    "p-4 rounded-3xl border flex flex-col items-center gap-2 transition-all",
                    formData.vibes.includes(vibe.id) ? "bg-brand-olive/10 border-brand-olive ring-1 ring-brand-olive" : "bg-white border-brand-olive/10"
                  )}
                >
                  <span className="text-3xl">{vibe.emoji}</span>
                  <span className="font-medium">{vibe.label}</span>
                </button>
              ))}
            </div>
          </div>
        );
      case 6:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-serif">Tell us a bit about yourself</h2>
            <textarea 
              placeholder="Your story..." 
              className="w-full p-4 rounded-2xl border border-brand-olive/20 focus:ring-2 focus:ring-brand-olive outline-none h-40 resize-none"
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
            />
          </div>
        );
      case 7:
        return (
          <div className="space-y-6 text-center">
            <h2 className="text-3xl font-serif">Last step! Your profile picture</h2>
            <div className="flex justify-center">
              <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-brand-olive/20 group cursor-pointer">
                {formData.profilePicture ? (
                  <img src={formData.profilePicture} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                ) : (
                  <div className="w-full h-full bg-brand-olive/5 flex items-center justify-center">
                    <Camera size={40} className="text-brand-olive/40" />
                  </div>
                )}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white text-sm font-bold">Change</span>
                </div>
              </div>
            </div>
            <div className="pt-8">
              <label className="flex items-center justify-center gap-3 cursor-pointer group">
                <div className={cn(
                  "w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all",
                  formData.isHost ? "bg-brand-olive border-brand-olive" : "border-brand-olive/20 group-hover:border-brand-olive"
                )}>
                  {formData.isHost && <Check size={16} className="text-white" />}
                </div>
                <input 
                  type="checkbox" 
                  className="hidden" 
                  checked={formData.isHost}
                  onChange={(e) => setFormData({ ...formData, isHost: e.target.checked })}
                />
                <span className="text-lg font-medium">I want to host experiences</span>
              </label>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-brand-cream flex items-center justify-center p-4">
      <div className="max-w-xl w-full bg-white rounded-[48px] shadow-2xl p-8 md:p-12 relative overflow-hidden">
        {/* Progress Bar */}
        <div className="absolute top-0 left-0 w-full h-2 bg-brand-olive/5">
          <motion.div 
            className="h-full bg-brand-olive"
            initial={{ width: 0 }}
            animate={{ width: `${(step / totalSteps) * 100}%` }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="min-h-[400px]"
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-between items-center mt-12">
          {step > 1 ? (
            <button 
              onClick={prevStep}
              className="flex items-center gap-2 text-brand-earth/60 hover:text-brand-earth font-medium transition-colors"
            >
              <ArrowLeft size={20} /> Back
            </button>
          ) : <div />}

          {step < totalSteps ? (
            <button 
              onClick={nextStep}
              disabled={step === 1 && (!formData.name || !formData.age)}
              className="btn-primary flex items-center gap-2 px-8 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue <ArrowRight size={20} />
            </button>
          ) : (
            <button 
              onClick={handleFinish}
              className="btn-primary flex items-center gap-2 px-10"
            >
              Start Exploring <Check size={20} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
