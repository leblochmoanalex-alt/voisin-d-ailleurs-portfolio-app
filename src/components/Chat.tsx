import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, MessageCircle, User, ArrowLeft, Smile } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { db, auth, handleFirestoreError, OperationType } from "../firebase";
import { 
  collection, 
  query, 
  where, 
  orderBy, 
  onSnapshot, 
  addDoc, 
  serverTimestamp, 
  doc, 
  getDoc 
} from "firebase/firestore";

interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: any;
}

interface ChatProps {
  receiverId: string;
  onBack: () => void;
}

export function Chat({ receiverId, onBack }: ChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const [receiver, setReceiver] = useState<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchReceiver = async () => {
      const docRef = doc(db, "users", receiverId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setReceiver(docSnap.data());
      }
    };
    fetchReceiver();
  }, [receiverId]);

  useEffect(() => {
    if (!auth.currentUser) return;

    const messagesRef = collection(db, "messages");
    const q = query(
      messagesRef,
      where("senderId", "in", [auth.currentUser.uid, receiverId]),
      where("receiverId", "in", [auth.currentUser.uid, receiverId]),
      orderBy("timestamp", "asc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Message[];
      setMessages(msgs);
      setTimeout(() => scrollRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, "messages");
    });

    return () => unsubscribe();
  }, [receiverId]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !auth.currentUser) return;

    try {
      await addDoc(collection(db, "messages"), {
        senderId: auth.currentUser.uid,
        receiverId: receiverId,
        text: inputText,
        timestamp: serverTimestamp(),
      });
      setInputText("");
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, "messages");
    }
  };

  const icebreakers = [
    "Hey! I saw we both love cooking. What's your favorite dish to make?",
    "Hi! Your vibe seems awesome. How long have you lived in the city?",
    "Hello! I'm planning a trip soon. Any local tips for a first-timer?"
  ];

  return (
    <div className="flex flex-col h-[600px] bg-white rounded-[32px] shadow-xl overflow-hidden border border-brand-olive/10">
      {/* Header */}
      <div className="p-4 bg-brand-cream border-b border-brand-olive/10 flex items-center gap-4">
        <button onClick={onBack} className="p-2 hover:bg-brand-olive/5 rounded-full transition-colors">
          <ArrowLeft size={20} />
        </button>
        <div className="flex items-center gap-3">
          <img 
            src={receiver?.profilePicture || "https://picsum.photos/seed/user/100/100"} 
            className="w-10 h-10 rounded-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div>
            <h3 className="font-serif font-bold">{receiver?.name || "Chat"}</h3>
            <p className="text-[10px] text-brand-olive font-bold uppercase tracking-widest">Online</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar">
        {messages.length === 0 && (
          <div className="space-y-6 py-10">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-brand-olive/5 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-olive">
                <Smile size={32} />
              </div>
              <p className="text-brand-earth/60 text-sm">Start the conversation with an icebreaker!</p>
            </div>
            <div className="grid gap-3">
              {icebreakers.map((text, i) => (
                <button 
                  key={i}
                  onClick={() => setInputText(text)}
                  className="text-left p-4 rounded-2xl bg-brand-cream/50 hover:bg-brand-cream border border-brand-olive/5 text-sm transition-colors italic"
                >
                  "{text}"
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) => {
          const isMe = msg.senderId === auth.currentUser?.uid;
          return (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className={cn(
                "flex",
                isMe ? "justify-end" : "justify-start"
              )}
            >
              <div className={cn(
                "max-w-[80%] p-4 rounded-3xl text-sm",
                isMe 
                  ? "bg-brand-olive text-white rounded-tr-none" 
                  : "bg-brand-cream text-brand-earth rounded-tl-none"
              )}>
                {msg.text}
              </div>
            </motion.div>
          );
        })}
        <div ref={scrollRef} />
      </div>

      {/* Input */}
      <form onSubmit={sendMessage} className="p-4 bg-brand-cream/30 border-t border-brand-olive/10 flex gap-2">
        <input 
          type="text" 
          placeholder="Type a message..." 
          className="flex-1 bg-white p-3 rounded-full border border-brand-olive/10 focus:ring-2 focus:ring-brand-olive outline-none text-sm"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
        <button 
          type="submit"
          disabled={!inputText.trim()}
          className="bg-brand-olive text-white p-3 rounded-full disabled:opacity-50 transition-all active:scale-90"
        >
          <Send size={20} />
        </button>
      </form>
    </div>
  );
}
