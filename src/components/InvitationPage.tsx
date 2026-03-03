"use client";

import { useState, useEffect, useRef } from "react";
import { Heart, MapPin, Calendar, Music, Volume2, VolumeX, ChevronDown } from "lucide-react";
import { motion, useScroll, useTransform, useInView } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

// Section Animation Component
function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={fadeInUp}
      className={className}
    >
      {children}
    </motion.section>
  );
}

export function InvitationPage() {
  const [isOpen, setIsOpen] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Get guest name from URL params
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const toParam = params.get("to");
    if (toParam) {
      setGuestName(toParam);
    }
  }, []);

  // RSVP State
  const [rsvpName, setRsvpName] = useState("");
  const [rsvpAttending, setRsvpAttending] = useState(true);
  const [rsvpGuests, setRsvpGuests] = useState("1");
  const [rsvpMessage, setRsvpMessage] = useState("");

  // Wish State
 const [wishName, setWishName] = useState("");
const [wishMessage, setWishMessage] = useState("");
const [wishLoading, setWishLoading] = useState(false);
const [wishes, setWishes] = useState<{
  id: string;
  name: string;
  message: string;
  date: string;
  createdAt: string;
}[]>([]);

useEffect(() => {
  const fetchWishes = async () => {
    try {
      const res = await fetch("/api/wishes");
      const data = await res.json();
      setWishes(data);
    } catch (error) {
      console.error("Gagal mengambil wishes:", error);
    }
  };
  fetchWishes();
}, []);

  // Wedding Details
  const weddingDate = new Date("2026-04-25T10:00:00");
  const groomName = "Evi";
  const brideName = "Raditya";
  const groomFullName = "Evi Deviyanti";
  const groomParents = "Putri dari Bapak Juheri & Ibu Ede Sumiyati";
  const brideFullName = "Raditya Putra";
  const brideParents = "Putra dari Bapak Rahman & Ibu Fatimah";

  // Countdown
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = weddingDate.getTime() - now;

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Audio Control
  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  // Open Invitation
  const handleOpenInvitation = () => {
    setIsOpen(true);
    if (audioRef.current) {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  // Submit RSVP
const [rsvpLoading, setRsvpLoading] = useState(false);
const [rsvpSuccess, setRsvpSuccess] = useState(false);

const handleSubmitRSVP = async (e: React.FormEvent) => {
  e.preventDefault();
  setRsvpLoading(true);
  try {
    const res = await fetch('/api/rvsp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: rsvpName,
        attendance: rsvpAttending,
        guestCount: Number(rsvpGuests),
        message: rsvpMessage
      })
    });

    if (!res.ok) throw new Error('Gagal mengirim RSVP');

    setRsvpSuccess(true);
    setRsvpName('');
    setRsvpGuests('1');
    setRsvpMessage('');
  } catch (err) {
    alert('Gagal mengirim RSVP, coba lagi.');
  } finally {
    setRsvpLoading(false);
  }
};

  // Submit Wish
const handleSubmitWish = async (e: React.FormEvent) => {
  e.preventDefault();
  setWishLoading(true);
  try {
    const res = await fetch('/api/wishes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: wishName, message: wishMessage })
    });

    if (!res.ok) throw new Error('Gagal mengirim ucapan');

    // Refetch dan replace seluruh state
    const refetch = await fetch('/api/wishes');
    const updatedWishes = await refetch.json();
    setWishes(updatedWishes);

    setWishName('');
    setWishMessage('');

  } catch (err) {
    alert('Gagal mengirim ucapan, coba lagi.');
  } finally {
    setWishLoading(false);
  }
};

  // Save to Calendar
  const handleSaveToCalendar = () => {
    const event = {
      title: `Pernikahan ${groomName} & ${brideName}`,
      start: weddingDate,
      end: new Date(weddingDate.getTime() + 4 * 60 * 60 * 1000),
    };
    
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
DTSTART:${event.start.toISOString().replace(/[-:]/g, '').split('.')[0]}Z
DTEND:${event.end.toISOString().replace(/[-:]/g, '').split('.')[0]}Z
SUMMARY:${event.title}
DESCRIPTION:Pernikahan ${groomFullName} & ${brideFullName}
LOCATION:Gedung Serba Guna, Jakarta
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'wedding-invitation.ics';
    link.click();
  };

  // Cover Page with Entrance Animation
  if (!isOpen) {
    return (
      <div className="min-h-screen bg-[#E8D5D0] flex items-center justify-center p-6 relative overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1764425698432-e9e63e461751?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd2VkZGluZyUyMGZsb3dlcnMlMjBibHVzaCUyMHBpbmt8ZW58MXx8fHwxNzcyMzkwMzQ4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Wedding Flowers"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#E8D5D0]/80 via-[#E8D5D0]/60 to-[#E8D5D0]/80" />
        </div>

        <div className="max-w-md w-full relative z-10">
          {/* Initials Card - Animated */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="absolute top-8 left-8"
          >
            <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-xl backdrop-blur-sm">
              <span className="text-3xl font-serif text-[#1A1A1A]">
                {groomName[0]}{brideName[0]}
              </span>
            </div>
          </motion.div>

          {/* Main Content */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center pt-24"
          >
            <motion.p variants={fadeIn} className="text-xs tracking-[0.3em] text-[#6B5A52] mb-8 uppercase">
              The Wedding of
            </motion.p>
            
            <motion.h1 variants={scaleIn} className="text-5xl font-serif text-[#1A1A1A] mb-2">
              {groomName}
            </motion.h1>
            <motion.p variants={fadeIn} className="text-2xl font-serif italic text-[#6B5A52] mb-2">
              &
            </motion.p>
            <motion.h1 variants={scaleIn} className="text-5xl font-serif text-[#1A1A1A] mb-12">
              {brideName}
            </motion.h1>

            {/* Guest Name */}
            <motion.div variants={fadeInUp} className="mb-12 px-6">
              <p className="text-xs tracking-widest text-[#8B7267] mb-2 uppercase">Dear</p>
              <p className="text-xl text-[#1A1A1A] mb-4 font-serif">
                {guestName || "Guest"}
              </p>
            </motion.div>

            {/* Open Button */}
            <motion.div variants={scaleIn}>
              <Button
                onClick={handleOpenInvitation}
                className="bg-[#1A1A1A] hover:bg-[#6B5A52] text-white px-12 py-6 rounded-full tracking-wider uppercase text-sm shadow-xl transition-all duration-300 hover:scale-105"
              >
                Open Invitation
              </Button>
            </motion.div>
          </motion.div>

          {/* Music Icon - Animated */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="absolute bottom-8 right-8"
          >
            <div className="w-14 h-14 bg-white rounded-full shadow-xl flex items-center justify-center backdrop-blur-sm">
              <Music className="w-5 h-5 text-[#8B7267]" />
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-[#E8D5D0]"
    >
      {/* Audio Element */}
      <audio ref={audioRef} loop>
        <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mpeg" />
      </audio>

      {/* Music Control Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
        onClick={toggleAudio}
        className="fixed top-6 right-6 z-50 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition-all hover:scale-110"
      >
        {isPlaying ? (
          <Volume2 className="w-5 h-5 text-[#1A1A1A]" />
        ) : (
          <VolumeX className="w-5 h-5 text-[#1A1A1A]" />
        )}
      </motion.button>

      {/* Section 1: Welcome with Background */}
      <AnimatedSection className="min-h-screen flex flex-col items-center justify-center px-6 py-16 relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1760411070331-ed8fc2e235a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwcm9tYW50aWMlMjBjb3VwbGUlMjBzaWxob3VldHRlfGVufDF8fHx8MTc3MjM5MDM0OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Couple Silhouette"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#E8D5D0]/90 to-[#E8D5D0]/70" />
        </div>

        <div className="max-w-md w-full text-center relative z-10">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-sm tracking-[0.3em] text-[#8B7267] mb-6 uppercase"
          >
            Welcome to our
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl font-serif text-[#1A1A1A] mb-2"
          >
            Love
          </motion.h2>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-5xl tracking-wide text-[#1A1A1A] mb-12 uppercase"
          >
            Story
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-sm text-[#6B5A52] leading-relaxed mb-8"
          >
            In April 2024, in the heart of Semarang, our story began in a small, cozy coffee shop. 
            Coffee were no grand gestures, but two cups of coffee and no pretending.
          </motion.p>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <ChevronDown className="w-6 h-6 text-[#8B7267] mx-auto" />
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Section 2: Salam Pembukaan */}
      <AnimatedSection className="min-h-screen flex items-center justify-center px-6 py-16 bg-[#F4E5E0] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1620763049710-ebd6432782df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhbSUyMHBpbmslMjBhYnN0cmFjdCUyMGVsZWdhbnQlMjB0ZXh0dXJlfGVufDF8fHx8MTc3MjM5MDM0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Background"
            className="w-full h-full object-cover"
          />
        </div>
        
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="max-w-md text-center relative z-10"
        >
          <motion.p variants={fadeIn} className="text-sm tracking-[0.3em] text-[#8B7267] mb-8 uppercase">
            Assalamu&apos;alaikum Wr. Wb.
          </motion.p>
          <motion.p variants={fadeInUp} className="text-sm text-[#1A1A1A] leading-relaxed mb-8">
            Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud mengundang Bapak/Ibu/Saudara/i 
            untuk menghadiri acara pernikahan kami.
          </motion.p>
          <motion.div variants={scaleIn} className="w-16 h-px bg-[#6B5A52] mx-auto"></motion.div>
        </motion.div>
      </AnimatedSection>

      {/* Section 3: Mempelai with Background */}
      <AnimatedSection className="min-h-screen flex items-center justify-center px-6 py-16 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img 
            src="https://images.unsplash.com/photo-1720686614682-3c6767acad96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwcm9zZSUyMGdvbGQlMjB3ZWRkaW5nJTIwZGV0YWlsc3xlbnwxfHx8fDE3NzIzOTAzNDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Wedding Details"
            className="w-full h-full object-cover"
          />
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="max-w-md w-full relative z-10"
        >
          <motion.p variants={fadeIn} className="text-sm tracking-[0.3em] text-[#8B7267] mb-12 uppercase text-center">
            The Bride & Groom
          </motion.p>
          
          <div className="space-y-12">
            {/* Bride */}
            <motion.div variants={fadeInUp} className="text-center">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="w-32 h-32 mx-auto mb-6 rounded-full bg-[#F4E5E0] flex items-center justify-center shadow-lg overflow-hidden"
              >
                <span className="text-5xl font-serif text-[#6B5A52]">{groomName[0]}</span>
              </motion.div>
              <h3 className="text-2xl font-serif text-[#1A1A1A] mb-2">{groomFullName}</h3>
              <p className="text-xs text-[#8B7267]">{groomParents}</p>
            </motion.div>

            {/* Divider */}
            <motion.div variants={scaleIn} className="flex items-center justify-center">
              <div className="w-12 h-px bg-[#8B7267]"></div>
              <span className="mx-4 text-2xl font-serif text-[#6B5A52]">&</span>
              <div className="w-12 h-px bg-[#8B7267]"></div>
            </motion.div>

            {/* Groom */}
            <motion.div variants={fadeInUp} className="text-center">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="w-32 h-32 mx-auto mb-6 rounded-full bg-[#F4E5E0] flex items-center justify-center shadow-lg overflow-hidden"
              >
                <span className="text-5xl font-serif text-[#6B5A52]">{brideName[0]}</span>
              </motion.div>
              <h3 className="text-2xl font-serif text-[#1A1A1A] mb-2">{brideFullName}</h3>
              <p className="text-xs text-[#8B7267]">{brideParents}</p>
            </motion.div>
          </div>
        </motion.div>
      </AnimatedSection>

      {/* Section 4: Ayat Al-Qur'an with Background */}
      <AnimatedSection className="min-h-screen flex items-center justify-center px-6 py-16 bg-[#6B5A52] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1758696642936-632fafb48101?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpc2xhbWljJTIwZ2VvbWV0cmljJTIwcGF0dGVybiUyMGdvbGR8ZW58MXx8fHwxNzcyMzI0OTEzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Islamic Pattern"
            className="w-full h-full object-cover"
          />
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="max-w-md text-center relative z-10"
        >
          <motion.div variants={fadeIn} className="mb-8">
            <p className="text-2xl font-serif mb-8 leading-relaxed" dir="rtl">
              وَمِنْ ءَايَٰتِهِۦٓ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَٰجًا لِّتَسْكُنُوٓا۟ إِلَيْهَا 
              وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً
            </p>
          </motion.div>
          
          <motion.p variants={fadeInUp} className="text-sm leading-relaxed mb-6 text-[#E8D5D0]">
            &quot;Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu 
            dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan 
            di antaramu rasa kasih dan sayang.&quot;
          </motion.p>
          
          <motion.p variants={fadeIn} className="text-xs text-[#F4E5E0] tracking-widest">
            QS. AR-RUM: 21
          </motion.p>
        </motion.div>
      </AnimatedSection>

      {/* Section 5: Countdown */}
      <AnimatedSection className="min-h-screen flex items-center justify-center px-6 py-16 bg-white">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="max-w-md w-full text-center"
        >
          <motion.p variants={fadeIn} className="text-sm tracking-[0.3em] text-[#8B7267] mb-12 uppercase">
            Counting Down
          </motion.p>
          
          <motion.div variants={staggerContainer} className="grid grid-cols-4 gap-4 mb-12">
            {[
              { label: "Days", value: timeLeft.days },
              { label: "Hours", value: timeLeft.hours },
              { label: "Minutes", value: timeLeft.minutes },
              { label: "Seconds", value: timeLeft.seconds },
            ].map((item) => (
              <motion.div 
                key={item.label}
                variants={scaleIn}
                whileHover={{ scale: 1.05 }}
                className="bg-[#F4E5E0] rounded-xl p-4 shadow-sm"
              >
                <div className="text-3xl font-serif text-[#6B5A52] mb-1">{item.value}</div>
                <div className="text-xs text-[#8B7267] uppercase">{item.label}</div>
              </motion.div>
            ))}
          </motion.div>
          
          <motion.p variants={fadeIn} className="text-sm text-[#1A1A1A] mb-2">
            20 Desember 2025
          </motion.p>
          
          <motion.div variants={scaleIn}>
            <Button
              onClick={handleSaveToCalendar}
              className="mt-6 bg-transparent border-2 border-[#8B7267] hover:bg-[#8B7267] text-[#8B7267] hover:text-white px-8 py-5 rounded-full text-xs tracking-wider uppercase transition-all"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Save the Date
            </Button>
          </motion.div>
        </motion.div>
      </AnimatedSection>

      {/* Section 6: Akad */}
      <AnimatedSection className="min-h-screen flex items-center justify-center px-6 py-16 bg-[#E8D5D0]">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="max-w-md w-full"
        >
          <motion.p variants={fadeIn} className="text-sm tracking-[0.3em] text-[#8B7267] mb-12 uppercase text-center">
            Akad Nikah
          </motion.p>
          
          <motion.div variants={fadeInUp} className="bg-white rounded-3xl p-8 shadow-lg text-center">
            <motion.div whileHover={{ scale: 1.1 }} transition={{ type: "spring", stiffness: 300 }}>
              <Calendar className="w-10 h-10 text-[#8B7267] mx-auto mb-4" />
            </motion.div>
            <p className="text-lg font-serif text-[#1A1A1A] mb-1">Sabtu</p>
            <p className="text-sm text-[#6B5A52] mb-6">20 Desember 2025 | 08:00 - 10:00 WIB</p>
            
            <div className="w-12 h-px bg-[#8B7267] mx-auto my-6"></div>
            
            <motion.div whileHover={{ scale: 1.1 }} transition={{ type: "spring", stiffness: 300 }}>
              <MapPin className="w-10 h-10 text-[#8B7267] mx-auto mb-4" />
            </motion.div>
            <p className="text-lg font-serif text-[#1A1A1A] mb-2">Masjid Al-Ikhlas</p>
            <p className="text-xs text-[#6B5A52] leading-relaxed">
              Jl. Raya Kebayoran No. 123<br />
              Jakarta Selatan 12345
            </p>
          </motion.div>
        </motion.div>
      </AnimatedSection>

      {/* Section 7: Resepsi */}
      <AnimatedSection className="min-h-screen flex items-center justify-center px-6 py-16 bg-[#F4E5E0]">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="max-w-md w-full"
        >
          <motion.p variants={fadeIn} className="text-sm tracking-[0.3em] text-[#8B7267] mb-12 uppercase text-center">
            Resepsi
          </motion.p>
          
          <motion.div variants={fadeInUp} className="bg-white rounded-3xl p-8 shadow-lg text-center mb-8">
            <motion.div whileHover={{ scale: 1.1 }} transition={{ type: "spring", stiffness: 300 }}>
              <Calendar className="w-10 h-10 text-[#8B7267] mx-auto mb-4" />
            </motion.div>
            <p className="text-lg font-serif text-[#1A1A1A] mb-1">Sabtu</p>
            <p className="text-sm text-[#6B5A52] mb-6">20 Desember 2025 | 11:00 - 14:00 WIB</p>
            
            <div className="w-12 h-px bg-[#8B7267] mx-auto my-6"></div>
            
            <motion.div whileHover={{ scale: 1.1 }} transition={{ type: "spring", stiffness: 300 }}>
              <MapPin className="w-10 h-10 text-[#8B7267] mx-auto mb-4" />
            </motion.div>
            <p className="text-lg font-serif text-[#1A1A1A] mb-2">Gedung Serba Guna</p>
            <p className="text-xs text-[#6B5A52] leading-relaxed mb-6">
              Jl. Kemang Raya No. 456<br />
              Jakarta Selatan 12730
            </p>
            
            <motion.div whileHover={{ scale: 1.05 }}>
              <Button
                onClick={() => window.open("https://maps.google.com/?q=Gedung+Serba+Guna+Jakarta", "_blank")}
                className="w-full bg-[#6B5A52] hover:bg-[#1A1A1A] text-white py-5 rounded-full text-xs tracking-wider uppercase transition-all"
              >
                <MapPin className="w-4 h-4 mr-2" />
                Open Maps
              </Button>
            </motion.div>
          </motion.div>

          {/* Map */}
          <motion.div variants={fadeInUp} className="w-full h-48 bg-gray-200 rounded-2xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.666666666667!2d106.8166!3d-6.2666!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTUnNTkuOCJTIDEwNsKwNDgnNTkuOCJF!5e0!3m2!1sen!2sid!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
            ></iframe>
          </motion.div>
        </motion.div>
      </AnimatedSection>

      {/* Section 8: RSVP */}
      <AnimatedSection className="min-h-screen flex items-center justify-center px-6 py-16 bg-white">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="max-w-md w-full"
        >
          <motion.p variants={fadeIn} className="text-sm tracking-[0.3em] text-[#8B7267] mb-12 uppercase text-center">
            RSVP
          </motion.p>
          
          <motion.div variants={fadeInUp} className="bg-[#F4E5E0] rounded-3xl p-8 shadow-lg">
            <p className="text-center text-xs text-[#6B5A52] mb-8">
              Mohon konfirmasi kehadiran sebelum 15 Desember 2025
            </p>
            
            <form onSubmit={handleSubmitRSVP}>
              <motion.div variants={fadeInUp} className="mb-6">
                <Input
                  type="text"
                  placeholder="Nama Lengkap"
                  value={rsvpName}
                  onChange={(e) => setRsvpName(e.target.value)}
                  required
                  className="border-[#E8D5D0] bg-white rounded-full px-6 py-5 text-sm"
                />
              </motion.div>

              <motion.div variants={fadeInUp} className="mb-6">
                <div className="flex items-center justify-center gap-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="attending"
                      checked={rsvpAttending}
                      onChange={() => setRsvpAttending(true)}
                      className="w-4 h-4 accent-[#6B5A52]"
                    />
                    <span className="text-sm text-[#1A1A1A]">Hadir</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="attending"
                      checked={!rsvpAttending}
                      onChange={() => setRsvpAttending(false)}
                      className="w-4 h-4 accent-[#6B5A52]"
                    />
                    <span className="text-sm text-[#1A1A1A]">Tidak Hadir</span>
                  </label>
                </div>
              </motion.div>

              {rsvpAttending && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-6"
                >
                  <Input
                    type="number"
                    min="1"
                    max="5"
                    placeholder="Jumlah Tamu"
                    value={rsvpGuests}
                    onChange={(e) => setRsvpGuests(e.target.value)}
                    className="border-[#E8D5D0] bg-white rounded-full px-6 py-5 text-sm"
                  />
                </motion.div>
              )}

              <motion.div variants={fadeInUp} className="mb-6">
                <Textarea
                  placeholder="Pesan (opsional)"
                  value={rsvpMessage}
                  onChange={(e) => setRsvpMessage(e.target.value)}
                  rows={3}
                  className="border-[#E8D5D0] bg-white rounded-2xl px-6 py-4 text-sm"
                />
              </motion.div>

              <motion.div variants={scaleIn} whileHover={{ scale: 1.02 }}>
                 {rsvpSuccess ? (
                    <div className="text-center py-4 text-[#6B5A52] text-sm">
                      Terima kasih! Konfirmasi kehadiran kamu sudah diterima.
                    </div>
                                 ) : (
                <Button
                  type="submit"
                  disabled={rsvpLoading}
                  className="w-full bg-[#6B5A52] hover:bg-[#1A1A1A] text-white py-5 rounded-full text-xs tracking-wider uppercase transition-all"
>
                  {rsvpLoading ? 'Mengirim...' : 'Kirim Konfirmasi'}
                </Button>
                )}
              </motion.div>
            </form>
          </motion.div>
        </motion.div>
      </AnimatedSection>

      {/* Section 9: Wishes */}
      <AnimatedSection className="min-h-screen flex items-center justify-center px-6 py-16 bg-[#E8D5D0]">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="max-w-md w-full"
        >
          <motion.p variants={fadeIn} className="text-sm tracking-[0.3em] text-[#8B7267] mb-12 uppercase text-center">
            Wedding Wishes
          </motion.p>
          
          {/* Wish Form */}
          <motion.div variants={fadeInUp} className="bg-white rounded-3xl p-8 shadow-lg mb-8">
            <form onSubmit={handleSubmitWish}>
              <div className="mb-4">
                <Input
                  type="text"
                  placeholder="Nama Anda"
                  value={wishName}
                  onChange={(e) => setWishName(e.target.value)}
                  required
                  className="border-[#E8D5D0] rounded-full px-6 py-5 text-sm bg-white"
                />
              </div>
              <div className="mb-4">
                <Textarea
                  placeholder="Tulis ucapan & doa..."
                  value={wishMessage}
                  onChange={(e) => setWishMessage(e.target.value)}
                  required
                  rows={3}
                  className="border-[#E8D5D0] rounded-2xl px-6 py-4 text-sm bg-white"
                />
              </div>
              <motion.div whileHover={{ scale: 1.02 }}>
                <Button
                    type="submit"
                    disabled={wishLoading}
                    className="w-full bg-[#6B5A52] hover:bg-[#1A1A1A] text-white py-5 rounded-full text-xs tracking-wider uppercase transition-all disabled:opacity-60"
                      >
                    {wishLoading ? 'Mengirim...' : 'Kirim Ucapan'}
                  </Button>
              </motion.div>
            </form>
          </motion.div>

          {/* Wishes List */}
      <motion.div variants={staggerContainer} className="space-y-4 max-h-96 overflow-y-auto overflow-x-hidden pr-1">
        {wishes.length === 0 ? (
          <p className="text-center text-xs text-[#8B7267] py-6">
           Belum ada ucapan. Jadilah yang pertama! 🤍
          </p>
            ) : (
            wishes.map((wish) => (
              <motion.div
                key={wish.id}
                variants={fadeInUp}
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-[#E8D5D0]">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-[#F4E5E0] rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-sm text-[#6B5A52]">{wish.name[0].toUpperCase()}</span>
          </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-[#1A1A1A] font-medium">{wish.name}</p>
                  <p className="text-xs text-[#8B7267]">{wish.date}</p>
                  </div>
                  <p className="text-xs text-[#6B5A52] leading-relaxed">{wish.message}</p>
                </div>
                </div>
              </motion.div>
              ))
            )}
          </motion.div>
        </motion.div>
      </AnimatedSection>

      {/* Footer */}
      <motion.footer 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="py-16 bg-[#1A1A1A] text-white text-center px-6"
      >
        <div className="max-w-md mx-auto">
          <motion.div 
            variants={scaleIn}
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="w-12 h-12 bg-[#F4E5E0] rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <Heart className="w-6 h-6 text-[#6B5A52]" />
          </motion.div>
          <motion.h3 variants={fadeIn} className="text-2xl font-serif mb-4">
            {groomName} & {brideName}
          </motion.h3>
          <motion.p variants={fadeInUp} className="text-xs text-[#E8D5D0] leading-relaxed mb-6">
            Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i 
            berkenan hadir untuk memberikan doa restu.
          </motion.p>
          <motion.div variants={scaleIn} className="w-16 h-px bg-[#8B7267] mx-auto my-6"></motion.div>
          <motion.p variants={fadeIn} className="text-xs text-[#F4E5E0] tracking-wider">
            Wassalamu&apos;alaikum Wr. Wb.
          </motion.p>
        </div>
      </motion.footer>
    </motion.div>
  );
}
