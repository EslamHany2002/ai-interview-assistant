"use client";
import { useState, useEffect, useRef } from "react";

interface Props {
  onTranscript: (text: string) => void;
}

export default function VoiceRecorder({ onTranscript }: Props) {
  const [listening, setListening] = useState(false);
  const [supported, setSupported] = useState(false);
  const [lang, setLang] = useState<"ar-EG" | "en-US">("en-US");
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      setSupported(true);
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;

      recognition.onresult = (event: any) => {
        let finalTranscript = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          }
        }
        if (finalTranscript) {
          onTranscript(finalTranscript);
        }
      };

      recognition.onend = () => setListening(false);
      recognitionRef.current = recognition;
    }
  }, []);

  function toggleListening() {
    if (!recognitionRef.current) return;
    if (listening) {
      recognitionRef.current.stop();
      setListening(false);
    } else {
      recognitionRef.current.lang = lang;
      recognitionRef.current.start();
      setListening(true);
    }
  }

  if (!supported) return null;

  return (
    <div className="flex items-center gap-2 mb-2">
      {/* Language Toggle */}
      <button
        type="button"
        onClick={() => {
          if (listening) {
            recognitionRef.current?.stop();
            setListening(false);
          }
          setLang(lang === "ar-EG" ? "en-US" : "ar-EG");
        }}
        className="px-3 py-2 rounded-lg text-xs font-semibold bg-gray-800 hover:bg-gray-700 transition border border-gray-700"
      >
        {lang === "ar-EG" ? "🇪🇬 عربي" : "🇺🇸 English"}
      </button>

      {/* Mic Button */}
      <button
        type="button"
        onClick={toggleListening}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition ${
          listening
            ? "bg-red-600 hover:bg-red-700 animate-pulse"
            : "bg-gray-700 hover:bg-gray-600"
        }`}
      >
        {listening ? (
          <>
            <span className="w-2 h-2 bg-white rounded-full animate-ping" />
            جاري التسجيل... اضغط للإيقاف
          </>
        ) : (
          <>🎤 تكلم بدل ما تكتب</>
        )}
      </button>
    </div>
  );
}