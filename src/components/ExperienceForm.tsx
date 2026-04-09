import { useState } from "react";
import { motion } from "motion/react";
import { Home, Utensils, Heart, Clock, DollarSign, Check, Globe } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { CATEGORIES } from "../constants";
import { db, auth, handleFirestoreError, OperationType } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

interface ExperienceFormProps {
  onComplete: () => void;
  onCancel: () => void;
}

export function ExperienceForm({ onComplete, onCancel }: ExperienceFormProps) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    type: "daily life",
    duration: "2-3 hours",
    price: "",
    liveMyLife: true,
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser) return;
    setLoading(true);

    try {
      await addDoc(collection(db, "experiences"), {
        ...formData,
        hostId: auth.currentUser.uid,
        price: parseFloat(formData.price) || 0,
        createdAt: serverTimestamp(),
      });
      onComplete();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, "experiences");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-[48px] shadow-2xl p-8 md:p-12 border border-brand-olive/10">
      <div className="mb-10 text-center">
        <h2 className="text-4xl font-serif mb-2">Create an Experience</h2>
        <p className="text-brand-earth/60">Share your daily life and culture with the world.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="space-y-4">
          <label className="text-sm font-bold uppercase tracking-widest text-brand-olive">Experience Title</label>
          <input 
            type="text" 
            placeholder="e.g., Traditional Cooking with my Family" 
            className="w-full p-4 rounded-2xl border border-brand-olive/20 focus:ring-2 focus:ring-brand-olive outline-none"
            required
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          />
        </div>

        <div className="space-y-4">
          <label className="text-sm font-bold uppercase tracking-widest text-brand-olive">What will we do?</label>
          <textarea 
            placeholder="Describe the experience in detail..." 
            className="w-full p-4 rounded-2xl border border-brand-olive/20 focus:ring-2 focus:ring-brand-olive outline-none h-32 resize-none"
            required
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFormData({ ...formData, type: cat.id })}
              className={cn(
                "p-4 rounded-3xl border flex flex-col items-center gap-2 transition-all",
                formData.type === cat.id ? "bg-brand-olive/10 border-brand-olive ring-1 ring-brand-olive" : "bg-white border-brand-olive/10"
              )}
            >
              <span className="font-medium text-sm">{cat.label}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <label className="text-sm font-bold uppercase tracking-widest text-brand-olive flex items-center gap-2">
              <Clock size={14} /> Duration
            </label>
            <input 
              type="text" 
              placeholder="e.g., 3 hours" 
              className="w-full p-4 rounded-2xl border border-brand-olive/20 focus:ring-2 focus:ring-brand-olive outline-none"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
            />
          </div>
          <div className="space-y-4">
            <label className="text-sm font-bold uppercase tracking-widest text-brand-olive flex items-center gap-2">
              <DollarSign size={14} /> Price (USD)
            </label>
            <input 
              type="number" 
              placeholder="0 for free" 
              className="w-full p-4 rounded-2xl border border-brand-olive/20 focus:ring-2 focus:ring-brand-olive outline-none"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            />
          </div>
        </div>

        <div className="p-6 bg-brand-cream/50 rounded-3xl border border-brand-olive/10">
          <label className="flex items-center gap-4 cursor-pointer group">
            <div className={cn(
              "w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all",
              formData.liveMyLife ? "bg-brand-olive border-brand-olive" : "border-brand-olive/20 group-hover:border-brand-olive"
            )}>
              {formData.liveMyLife && <Check size={16} className="text-white" />}
            </div>
            <input 
              type="checkbox" 
              className="hidden" 
              checked={formData.liveMyLife}
              onChange={(e) => setFormData({ ...formData, liveMyLife: e.target.checked })}
            />
            <div>
              <span className="text-lg font-serif font-bold block">Immersive "Live My Life" Experience</span>
              <span className="text-sm text-brand-earth/60">Travelers will participate in your actual daily routine.</span>
            </div>
          </label>
        </div>

        <div className="flex gap-4 pt-4">
          <button 
            type="button" 
            onClick={onCancel}
            className="btn-secondary flex-1"
          >
            Cancel
          </button>
          <button 
            type="submit" 
            disabled={loading}
            className="btn-primary flex-1 flex items-center justify-center gap-2"
          >
            {loading ? "Publishing..." : "Publish Experience"} <Check size={20} />
          </button>
        </div>
      </form>
    </div>
  );
}
