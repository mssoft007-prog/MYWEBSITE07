import React, { useState, useEffect } from "react";
import { Mic, Loader2 } from "lucide-react";

interface VoiceInputButtonProps {
  onTranscript: (text: string) => void;
  isAr: boolean;
  id: string;
  className?: string;
}

export default function VoiceInputButton({ onTranscript, isAr, id, className = "" }: VoiceInputButtonProps) {
  const [isListening, setIsListening] = useState(false);
  const [supported, setSupported] = useState(false);
  const [recognition, setRecognition] = useState<any>(null);

  useEffect(() => {
    // Check Speech Recognition capability, handling vendor prefixes
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      setSupported(true);
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      
      // Update language setup dynamically
      rec.lang = isAr ? "ar-AE" : "en-US";

      rec.onstart = () => {
        setIsListening(true);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      rec.onerror = (event: any) => {
        console.error("Speech recognition dispatch error", event.error);
        setIsListening(false);
        if (event.error === "not-allowed") {
          alert(isAr 
            ? "يرجى منح صلاحية الوصول للميكروفون في متصفحك للبدء بالتسجيل الصوتي." 
            : "Please allow microphone access in your browser settings to record voice inputs."
          );
        }
      };

      rec.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          onTranscript(transcript);
        }
      };

      setRecognition(rec);
    }
  }, [isAr]);

  const toggleListening = () => {
    if (!supported || !recognition) {
      alert(isAr 
        ? "ميزة إملاء الصوت غير مدعومة بالكامل في متصفحك الحالي. يرجى استخدام متصفح Chrome أو Safari." 
        : "Voice-to-text input is not fully supported in your current browser. Please try Chrome or Safari."
      );
      return;
    }

    if (isListening) {
      recognition.stop();
    } else {
      try {
        recognition.start();
      } catch (err) {
        console.error("Speech recognition startup error", err);
      }
    }
  };

  if (!supported) return null;

  return (
    <button
      id={id}
      type="button"
      onClick={toggleListening}
      className={`p-2 px-3 rounded-xl border transition-all duration-300 flex items-center justify-center gap-1.5 focus:outline-none cursor-pointer ${
        isListening
          ? "bg-red-500/10 border-red-500/30 text-red-500 animate-pulse"
          : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900"
      } ${className}`}
      title={isListening 
        ? (isAr ? "إيقاف الاستماع..." : "Stop listening...") 
        : (isAr ? "التحدث بصوتك (إملاء)" : "Dictate via Voice-to-Text")
      }
    >
      {isListening ? (
        <>
          <Loader2 size={13} className="animate-spin text-red-500" />
          <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-red-500">
            {isAr ? "جاري الاستماع..." : "Listening..."}
          </span>
        </>
      ) : (
        <>
          <Mic size={13} className="text-brand-blue" />
          <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-500">
            {isAr ? "إملاء صوتي" : "Voice Input"}
          </span>
        </>
      )}
    </button>
  );
}
