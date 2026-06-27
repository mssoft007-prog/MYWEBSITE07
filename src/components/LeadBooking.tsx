import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Calendar, 
  Clock, 
  MessageSquare, 
  PhoneCall, 
  User, 
  Mail, 
  Briefcase, 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2, 
  Users, 
  X,
  FileCheck2,
  BellRing
} from "lucide-react";
import { Service, Language } from "../types";
import VoiceInputButton from "./VoiceInputButton";

interface LeadBookingProps {
  services: Service[];
  activeLang: Language;
  onSuccess: (lead: any) => void;
  onClose?: () => void;
}

export default function LeadBooking({ services, activeLang, onSuccess, onClose }: LeadBookingProps) {
  const isAr = activeLang === "ar";
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    companyName: "",
    serviceId: services[0]?.id || "business-setup",
    preferredDate: "2026-06-01",
    preferredTime: "10:00 AM",
    message: ""
  });
  
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const steps = [
    { num: 1, title: isAr ? "معلومات الخدمة" : "Service Class" },
    { num: 2, title: isAr ? "تفاصيل الاتصال" : "Client Credentials" },
    { num: 3, title: isAr ? "جدولة الموعد" : "Session Schedule" }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const nextStep = () => {
    if (step === 1 && (!formData.serviceId)) return;
    if (step === 2 && (!formData.name || !formData.email || !formData.phone)) {
      alert(isAr ? "الرجاء تعبئة البيانات الأساسية (الاسم، البريد الإلكتروني، والهاتف)." : "Please complete the mandatory fields (Name, Email, and Phone).");
      return;
    }
    setStep(prev => Math.min(prev + 1, 3));
  };

  const prevStep = () => {
    setStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          source: "Consultation Booker"
        })
      });
      
      if (response.ok) {
        const result = await response.json();
        setSubmitted(true);
        onSuccess(result);
      } else {
        alert("Failed to submit booking. Please try again.");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const timeSlots = [
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM"
  ];

  return (
    <div id="booking_form_wrapper" className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden text-[#1e293b]">
      {/* Header */}
      <div className="bg-gradient-to-r from-brand-blue to-brand-slate p-6 text-white relative">
        {onClose && (
          <button 
            id="close_booking_btn"
            onClick={onClose}
            className="absolute top-4 right-4 text-white/70 hover:text-white transition"
          >
            <X size={20} />
          </button>
        )}
        <div className="flex items-center gap-3">
          <Calendar className="text-brand-gold" size={24} />
          <h3 className="text-xl font-display font-bold">
            {isAr ? "احجز استشارتك المجانية النخبوية" : "Book Elite Free Consultation"}
          </h3>
        </div>
        <p className="text-sm text-slate-300 mt-1">
          {isAr ? "تكلم مباشرة مع أحد مستشارينا المعتمدين في دبي" : "Direct access to our accredited Dubai executive advisory team"}
        </p>
      </div>

      {/* Progress Tracker */}
      {!submitted && (
        <div className="p-6 bg-slate-50/50 border-b border-slate-100">
          <div className="flex justify-between items-center relative">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-200 -translate-y-1/2 z-0" />
            
            {steps.map((s, idx) => {
              const isActive = step >= s.num;
              const isCurrent = step === s.num;
              return (
                <div key={s.num} className="z-10 flex flex-col items-center gap-1.5 bg-transparent">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                    isCurrent 
                      ? "bg-brand-gold text-brand-blue ring-4 ring-brand-gold/20" 
                      : isActive 
                        ? "bg-brand-blue text-white" 
                        : "bg-slate-200 text-slate-500"
                  }`}>
                    {isActive && step > s.num ? <CheckCircle2 size={16} /> : s.num}
                  </div>
                  <span className={`text-[11px] font-medium tracking-tight ${isCurrent ? "text-brand-blue font-semibold" : "text-slate-400"}`}>
                    {s.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Body Content */}
      <div className="p-6 h-[400px] overflow-y-auto">
        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              id="success_message"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center text-center h-full gap-4"
            >
              <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500">
                <FileCheck2 size={36} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-800">
                  {isAr ? "تم تسجيل طلبك بنجاح!" : "Sovereign Request Logged!"}
                </h4>
                <p className="text-sm text-slate-500 max-w-sm mt-1">
                  {isAr 
                    ? "تم حجز جلستك الاستشارية. سيقوم مدير حسابات العملاء لدينا بالتواصل معك عبر الواتساب لتأكيد الموعد خلال ساعة."
                    : "Your executive session is scheduled. A client relationship director will reach you via WhatsApp to authenticate details shortly."}
                </p>
              </div>
              <div className="text-xs bg-brand-gold/10 text-brand-blue font-mono px-3 py-1.5 rounded border border-brand-gold/20">
                DATE: {formData.preferredDate} | TIME: {formData.preferredTime}
              </div>
              <button
                id="reset_booking_btn"
                onClick={() => {
                  setStep(1);
                  setSubmitted(false);
                }}
                className="text-xs text-brand-gold hover:underline font-semibold mt-2"
              >
                {isAr ? "تسجيل موعد جديد" : "Schedule Another Advisory Block"}
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 h-full">
              {step === 1 && (
                <motion.div
                  id="step_1_content"
                  initial={{ x: isAr ? -30 : 30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: isAr ? 30 : -30, opacity: 0 }}
                  className="space-y-4"
                >
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                    {isAr ? "الخدمة المطلوبة" : "Enterprise Solution Scope"}
                  </label>
                  <div className="relative">
                    <select
                      id="booking_service_select"
                      name="serviceId"
                      value={formData.serviceId}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-gold/40 text-sm bg-slate-50 font-medium"
                    >
                      {services.map(s => (
                        <option key={s.id} value={s.id}>
                          {isAr ? s.titleAr : s.titleEn}
                        </option>
                      ))}
                    </select>
                    <Briefcase className="absolute left-3 top-3.5 text-slate-400" size={16} />
                  </div>

                   <div className="space-y-1.5 mt-2">
                    <div className="flex items-center justify-between">
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                        {isAr ? "شرح مقتضب للمتطلبات" : "Brief Notes (Opportunities/Obstacles)"}
                      </label>
                      <VoiceInputButton
                        id="booking_speech_mic_btn"
                        isAr={isAr}
                        onTranscript={(text) => {
                          setFormData(prev => ({
                            ...prev,
                            message: prev.message ? `${prev.message} ${text}` : text
                          }));
                        }}
                      />
                    </div>
                    <textarea
                      id="booking_message_textarea"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder={isAr ? "مثال: أريد تأسيس شركة شحن وتخليص جمركي مع فتح حساب بنكي في دبي" : "Example: Seeking dual license company setup in JAFZA coupled with multi-currency banking support."}
                      rows={5}
                      className="w-full p-4 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-gold/40 text-sm bg-slate-50 resize-none"
                    />
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  id="step_2_content"
                  initial={{ x: isAr ? -30 : 30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: isAr ? 30 : -30, opacity: 0 }}
                  className="space-y-3"
                >
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                      {isAr ? "الاسم الكامل للمفوض" : "Sovereign Client Full Name"}
                    </label>
                    <div className="relative">
                      <input
                        id="booking_name_input"
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder={isAr ? "سعادة ماجد الفهيم" : "His Excellency Majid Al Faheem"}
                        className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-gold/40 text-sm bg-slate-50"
                      />
                      <User className="absolute left-3 top-3 text-slate-400" size={16} />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                      {isAr ? "البريد الإلكتروني المهني" : "Professional Email Address"}
                    </label>
                    <div className="relative">
                      <input
                        id="booking_email_input"
                        type="email"
                        required
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="m.alfaheem@sovereignholdings.ae"
                        className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-gold/40 text-sm bg-slate-50"
                      />
                      <Mail className="absolute left-3 top-3 text-slate-400" size={16} />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                      {isAr ? "رقم الهاتف المتصل (الواتساب مفضل)" : "Business Mobile (WhatsApp Linked Preferred)"}
                    </label>
                    <div className="relative">
                      <input
                        id="booking_phone_input"
                        type="tel"
                        required
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+971 50 123 4567"
                        className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-gold/40 text-sm bg-slate-50"
                      />
                      <PhoneCall className="absolute left-3 top-3 text-slate-400" size={16} />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                      {isAr ? "اسم المؤسسة / الشركة (اختياري)" : "Corporate Entity / Trade Mark (Optional)"}
                    </label>
                    <div className="relative">
                      <input
                        id="booking_company_input"
                        type="text"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleInputChange}
                        placeholder={isAr ? "مجموعة الفهيم القابضة" : "Al Faheem Group Holdings"}
                        className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-gold/40 text-sm bg-slate-50"
                      />
                      <Users className="absolute left-3 top-3 text-slate-400" size={16} />
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  id="step_3_content"
                  initial={{ x: isAr ? -30 : 30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: isAr ? 30 : -30, opacity: 0 }}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                      {isAr ? "تحديد تاريخ الاستشارة" : "Select Executive Date"}
                    </label>
                    <div className="relative">
                      <input
                        id="booking_date_input"
                        type="date"
                        name="preferredDate"
                        value={formData.preferredDate}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-gold/40 text-sm bg-slate-50 font-mono"
                      />
                      <Calendar className="absolute left-3 top-3 text-slate-400" size={16} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                      {isAr ? "التوقيت المفضل (توقيت الإمارات)" : "T-Time Sector (GST Time Zone)"}
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {timeSlots.map(time => {
                        const isSelected = formData.preferredTime === time;
                        return (
                          <button
                            id={`time_slot_${time.replace(/[: ]/g, "_")}`}
                            type="button"
                            key={time}
                            onClick={() => setFormData(p => ({ ...p, preferredTime: time }))}
                            className={`py-2 px-1 text-xs font-semibold font-mono rounded-lg border transition-all ${
                              isSelected 
                                ? "bg-brand-blue text-white border-brand-blue shadow" 
                                : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                            }`}
                          >
                            {time}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </form>
          )}
        </AnimatePresence>
      </div>

      {/* Footer controls */}
      {!submitted && (
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
          <button
            id="prev_step_btn"
            type="button"
            onClick={prevStep}
            disabled={step === 1}
            className={`flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 transition ${step === 1 ? "opacity-0 cursor-default" : ""}`}
          >
            {isAr ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            {isAr ? "الرجوع" : "Back"}
          </button>

          {step < 3 ? (
            <button
              id="next_step_btn"
              type="button"
              onClick={nextStep}
              className="bg-brand-blue hover:bg-brand-slate text-white text-xs font-bold py-2 px-5 rounded-lg flex items-center gap-1.5 shadow"
            >
              {isAr ? "المتابعة" : "Proceed"}
              {isAr ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
            </button>
          ) : (
            <button
              id="submit_booking_btn"
              type="button"
              onClick={handleSubmit}
              disabled={loading}
              className="bg-brand-gold hover:bg-brand-amber text-brand-blue text-xs font-bold py-2 px-6 rounded-lg shadow-md transition-all flex items-center gap-1.5"
            >
              {loading ? (isAr ? "معالجة..." : "Authorizing...") : (isAr ? "تأكيد الموعد" : "Authenticate Session")}
              <CheckCircle2 size={16} />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
