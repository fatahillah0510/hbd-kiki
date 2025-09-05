import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import Confetti from "react-confetti";
import { Gift, PartyPopper, Music, Download } from "lucide-react";
import html2canvas from "html2canvas";

// Simple shadcn-like card (fallback if shadcn isn't available in the preview)
const Card = ({ className = "", children }) => (
  <div className={`rounded-2xl shadow-xl bg-white/80 backdrop-blur p-6 ${className}`}>{children}</div>
);

export default function BirthdayMegah() {
  const [w, setW] = useState(1024);
  const [h, setH] = useState(768);
  const [showConfetti, setShowConfetti] = useState(true);
  const [nama, setNama] = useState("Kiki");
  const [ucapan, setUcapan] = useState(
    "Selamat ulang tahun ya! Ingat, umur itu cuma angka… tapi kue ulang tahun tetep wajib ada"
  );
  const [dari, setDari] = useState("Fatha");
  const cardRef = useRef(null);

  useEffect(() => {
    const onResize = () => {
      setW(window.innerWidth);
      setH(window.innerHeight);
    };
    onResize();
    window.addEventListener("resize", onResize);
    const confettiTimer = setTimeout(() => setShowConfetti(false), 8000);
    return () => {
      window.removeEventListener("resize", onResize);
      clearTimeout(confettiTimer);
    };
  }, []);

  const downloadCard = async () => {
    if (!cardRef.current) return;
    const canvas = await html2canvas(cardRef.current, {
      backgroundColor: null,
      scale: 2,
      useCORS: true,
    });
    const data = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = data;
    a.download = `Kartu_Ucapan_${nama}.png`;
    a.click();
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50 relative overflow-hidden">
      {/* Decorative shimmering gradient blobs */}
      <div className="pointer-events-none absolute -top-40 -left-40 w-[40rem] h-[40rem] bg-pink-300/20 blur-3xl rounded-full"/>
      <div className="pointer-events-none absolute -bottom-40 -right-40 w-[40rem] h-[40rem] bg-purple-300/20 blur-3xl rounded-full"/>

      {showConfetti && <Confetti width={w} height={h} numberOfPieces={350} gravity={0.15} />}

      {/* Ribbons */}
      <Ribbon className="hidden md:block absolute top-0 left-0" />
      <Ribbon className="hidden md:block absolute top-0 right-0 rotate-y-180 scale-x-[-1]" />
      <TinyRibbons />

      {/* NAV */}
      <nav className="sticky top-0 z-30 backdrop-blur bg-white/40 border-b border-white/50">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 font-semibold text-rose-600">
            <PartyPopper className="w-5 h-5" />
            <span>Birthday Royale</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <a href="#kartu" className="hover:underline">Kartu Ucapan</a>
            <a href="#galeri" className="hover:underline">Galeri Kue</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header className="relative">
        <div className="max-w-6xl mx-auto px-4 pt-14 pb-10 grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="order-2 md:order-1"
          >
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-rose-700">
              Selamat Ulang Tahun <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-fuchsia-500">{nama}</span>!
            </h1>
            <p className="mt-4 text-rose-800/80 text-lg md:text-xl">
              Website ultah megah bertema feminin dengan kue manis, kartu ucapan elegan, dan pita-pita imut ✨
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="#kartu" className="px-4 py-2 rounded-2xl bg-rose-600 text-white shadow-lg hover:shadow-xl transition">Lihat Kartu</a>
              <a href="#galeri" className="px-4 py-2 rounded-2xl bg-white text-rose-700 border border-rose-200 shadow hover:shadow-md transition">Lihat Kue</a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="order-1 md:order-2"
          >
            <Cake3D />
          </motion.div>
        </div>
      </header>

      {/* KARTU UCAPAN */}
      <section id="kartu" className="py-12">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-5 gap-8 items-start">
          <div className="md:col-span-3">
            <Card>
              <div ref={cardRef} className="relative p-6 rounded-2xl bg-gradient-to-br from-white to-rose-50 border border-rose-100">
                <CornerBows />
                <div className="text-center">
                  <h2 className="text-3xl md:text-4xl font-extrabold text-rose-700">Kartu Ucapan</h2>
                  <p className="text-sm text-rose-700/70">Cetak atau unduh sebagai gambar</p>
                </div>
                <div className="mt-6 text-center">
                  <p className="text-xl">Untuk:</p>
                  <p className="text-3xl font-black text-rose-600">{nama}</p>
                </div>
                <div className="mt-6 text-center">
                  <p className="whitespace-pre-line text-lg leading-relaxed text-rose-900/90">{ucapan}</p>
                </div>
                <div className="mt-8 text-right">
                  <p className="text-rose-700">— {dari}</p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button onClick={downloadCard} className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-rose-600 text-white shadow hover:shadow-lg"><Download className="w-4 h-4"/> Unduh Kartu</button>
              </div>
            </Card>
          </div>

          <div className="md:col-span-2">
            <Card>
              <h3 className="text-xl font-semibold text-rose-700">Sesuaikan</h3>
              <div className="mt-4 space-y-4">
                <div>
                  <label className="text-sm text-rose-700/80">Nama Penerima</label>
                  <input value={nama} onChange={e=>setNama(e.target.value)} className="mt-1 w-full rounded-xl border border-rose-200 bg-white/70 px-3 py-2 outline-none focus:ring-2 focus:ring-rose-300"/>
                </div>
                <div>
                  <label className="text-sm text-rose-700/80">Ucapan</label>
                  <textarea rows={5} value={ucapan} onChange={e=>setUcapan(e.target.value)} className="mt-1 w-full rounded-xl border border-rose-200 bg-white/70 px-3 py-2 outline-none focus:ring-2 focus:ring-rose-300"/>
                </div>
                <div>
                  <label className="text-sm text-rose-700/80">Dari</label>
                  <input value={dari} onChange={e=>setDari(e.target.value)} className="mt-1 w-full rounded-xl border border-rose-200 bg-white/70 px-3 py-2 outline-none focus:ring-2 focus:ring-rose-300"/>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* GALERI KUE */}
      <section id="galeri" className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-extrabold text-rose-700 mb-6">Galeri Kue</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1,2,3,4,5,6].map((i)=> (
              <motion.div key={i} initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} viewport={{ once: true }} transition={{duration:0.4, delay: i*0.05}} className="">
                <Card className="p-0 overflow-hidden">
                  <div className="relative aspect-[4/3] flex items-center justify-center bg-gradient-to-br from-rose-50 to-fuchsia-50">
                    <CakeMini index={i} />
                    <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.6),transparent_50%)]"/>
                  </div>
                  <div className="p-4">
                    <p className="font-semibold text-rose-700">Kue Spesial #{i}</p>
                    <p className="text-sm text-rose-700/70">Krim lembut, topping manis, dan hiasan pita imut.</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="pt-10 pb-16">
        <div className="max-w-6xl mx-auto px-4 text-center text-rose-700/70">
          <p>Dibuat dengan cinta <span className="inline-block">💖</span> — Tema feminin, megah, dan manis.</p>
        </div>
      </footer>
    </div>
  );
}

function Ribbon({ className = "" }) {
  return (
    <svg className={`w-64 h-64 ${className}`} viewBox="0 0 200 200" fill="none">
      <defs>
        <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f472b6"/>
          <stop offset="100%" stopColor="#a78bfa"/>
        </linearGradient>
      </defs>
      <path d="M10 20 C 60 -10, 100 60, 140 30 S 200 50, 190 100" stroke="url(#g1)" strokeWidth="10" strokeLinecap="round"/>
      <path d="M30 140 Q 100 110 170 180" stroke="url(#g1)" strokeWidth="8" strokeLinecap="round"/>
    </svg>
  );
}

function TinyRibbons(){
  return (
    <div className="pointer-events-none absolute inset-0">
      {Array.from({length: 24}).map((_,i)=> (
        <span key={i} style={{
          position:'absolute',
          top: Math.random()*100+'%',
          left: Math.random()*100+'%',
          transform: `rotate(${Math.random()*360}deg)`,
          opacity: 0.35
        }} className="text-rose-400 select-none">
          🎀
        </span>
      ))}
    </div>
  );
}

function CornerBows(){
  return (
    <>
      <span className="absolute -top-3 -left-3 text-3xl">🎀</span>
      <span className="absolute -top-3 -right-3 text-3xl">🎀</span>
      <span className="absolute -bottom-3 -left-3 text-3xl">🎀</span>
      <span className="absolute -bottom-3 -right-3 text-3xl">🎀</span>
    </>
  );
}

function Cake3D(){
  return (
    <div className="relative mx-auto w-full max-w-md">
      <motion.div initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} transition={{duration:0.8}} className="relative">
        <div className="relative mx-auto w-72 h-72">
          <CakeSVG />
        </div>
        <motion.div
          initial={{opacity:0, y:-10}}
          animate={{opacity:1, y:0}}
          transition={{delay:0.6}}
          className="mt-4 text-center text-rose-700 font-medium"
        >
          Kue berlapis krim dengan lilin berkilau ✨
        </motion.div>
      </motion.div>
    </div>
  );
}

function CakeMini({ index = 1 }){
  const hue = 320 + (index * 12);
  return (
    <svg viewBox="0 0 200 160" className="w-full h-full">
      <defs>
        <linearGradient id={`icing${index}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={`hsl(${hue}, 80%, 85%)`} />
          <stop offset="100%" stopColor={`hsl(${hue}, 70%, 75%)`} />
        </linearGradient>
        <linearGradient id={`cake${index}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe4e6" />
          <stop offset="100%" stopColor="#fecdd3" />
        </linearGradient>
      </defs>
      <rect x="40" y="80" width="120" height="40" rx="10" fill={`url(#cake${index})`} />
      <path d="M40 80 C60 70 80 70 100 80 C120 90 140 90 160 80 L160 100 L40 100 Z" fill={`url(#icing${index})`} />
      <rect x="70" y="60" width="60" height="20" rx="6" fill={`url(#icing${index})`} />
      <g>
        {[0,1,2].map(i=> (
          <g key={i}>
            <rect x={80 + i*20} y={50} width="2" height="10" fill="#f59e0b"/>
            <circle cx={81 + i*20} cy={49} r="3" fill="#fde68a"/>
          </g>
        ))}
      </g>
    </svg>
  );
}

function CakeSVG(){
  return (
    <svg viewBox="0 0 300 300" className="w-full h-full">
      <defs>
        <linearGradient id="gradIcing" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffd1dc" />
          <stop offset="100%" stopColor="#f9a8d4" />
        </linearGradient>
        <linearGradient id="gradCake" x1="0" y1="0" x2="0" y2="1">
