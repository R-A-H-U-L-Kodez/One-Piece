/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { 
  Menu, 
  Play, 
  ChevronRight,
  Search,
  Volume2,
  VolumeX,
  Star
} from "lucide-react";

// --- Components ---

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <motion.section ref={containerRef} className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-abyssal">
      {/* Video Background Layer */}
      <motion.div 
        style={{ scale }}
        className="absolute inset-0 z-0 overflow-hidden"
      >
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/vidssave.com Luffy Gear 5 Moonlit Night Live Wallpaper 4K HD _ One Piece Background for PC 720P.mp4" type="video/mp4" />
        </video>
        {/* Subtle Dark Overlay for contrast */}
        <div className="absolute inset-0 bg-black/30 md:bg-black/20" />
      </motion.div>
      
      <motion.div 
        style={{ y: y1 }}
        className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none"
      >
        <div className="w-[110%] h-[110%] bg-radial-gradient from-lunar/10 to-transparent blur-3xl" />
      </motion.div>

      {/* Hero Content */}
      <motion.div 
        style={{ opacity }}
        className="relative z-20 text-center px-6"
      >
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-nika font-black tracking-[0.5em] uppercase mb-6 text-sm drop-shadow-[0_2px_10px_rgba(0,0,0,1)]"
        >
          the dawn of a new era
        </motion.p>
        <motion.h1 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", damping: 12, stiffness: 100, delay: 0.4 }}
          className="text-7xl md:text-[12vw] leading-[0.85] text-lunar drop-shadow-[0_10px_35px_rgba(0,0,0,0.8)] font-black"
        >
          LIBERATION<br />HAS ARRIVED.
        </motion.h1>
      </motion.div>
    </motion.section>
  );
};

const Introduction = () => {
  return (
    <motion.section 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="bg-abyssal py-32 border-y border-lunar/5"
    >
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-8xl leading-none mb-10">
              A VOYAGE WITHOUT BORDERS.
            </h2>
            <p className="text-lunar/60 text-lg leading-relaxed max-w-lg mb-8">
              Step into the New World. From the churning waters of the Grand Line to the sky-piercing peaks of the Red Line, explore the definitive digital archive of the Straw Hat Pirates.
            </p>
            <div className="flex items-center gap-8">
              <div className="flex flex-col">
                <span className="text-nika text-3xl font-black">1116+</span>
                <span className="text-[10px] uppercase tracking-widest text-lunar/40">Episodes</span>
              </div>
              <div className="w-px h-10 bg-lunar/10" />
              <div className="flex flex-col">
                <span className="text-nika text-3xl font-black">27+</span>
                <span className="text-[10px] uppercase tracking-widest text-lunar/40">Years of Saga</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-video bg-lunar/5 overflow-hidden group"
          >
            <img 
              src="/wallapaper.jpg" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
              alt="One Piece Wallpaper"
            />
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

const CharacterShowcase = () => {
  const characters = [
    { name: "Monkey D. Luffy", role: "The Captain", bounty: "3,000,000,000", img: "/crew/luffy.jpg" },
    { name: "Roronoa Zoro", role: "The Swordsman", bounty: "1,111,000,000", img: "/crew/zoro.jpg" },
    { name: "Nami", role: "The Navigator", bounty: "366,000,000", img: "/crew/nami.jpg" },
    { name: "Sanji", role: "The Cook", bounty: "1,032,000,000", img: "/crew/sanji.jpg" },
    { name: "Usopp", role: "The Sniper", bounty: "500,000,000", img: "/crew/ussop.jpg" },
  ];

  return (
    <section className="py-32 container mx-auto px-6 border-b border-lunar/5">
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
        <h2 className="text-5xl md:text-8xl leading-none">THE STRAW HAT ARCHITECTS.</h2>
        <button className="flex items-center gap-2 text-nika font-bold uppercase tracking-widest text-xs group">
          View All Crew <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 h-auto md:h-[600px]">
        {characters.map((char, i) => (
          <motion.div 
            key={char.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="character-card group relative overflow-hidden"
          >
            <img src={char.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt={char.name} />
            <div className="absolute inset-0 bg-gradient-to-t from-abyssal via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
            <div className="absolute inset-0 p-8 flex flex-col justify-end z-20">
              <span className="text-nika text-xs font-bold tracking-[0.3em] uppercase mb-1 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0 duration-500">
                {char.role}
              </span>
              <h3 className="text-2xl mb-1">{char.name}</h3>
              <div className="h-px w-0 group-hover:w-full bg-crimson transition-all duration-700 mb-4" />
              <div className="overflow-hidden h-0 group-hover:h-auto transition-all duration-500">
                <span className="text-crimson font-black text-xl tracking-tighter">
                  B {char.bounty}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const PowersSection = () => {
  const powers = [
    { title: "AKUMA NO MI", jaTitle: "悪魔の実", type: "Devil Fruit", desc: "Supernatural fruits that grant the eater a unique power in exchange for their ability to swim.", color: "text-nika", glow: "shadow-nika/20" },
    { title: "KENBUNSHOKU", jaTitle: "見聞色", type: "Observation Haki", desc: "Allows the user to sense the presence of others and predict their moves.", color: "text-lunar/60", glow: "shadow-lunar/20" },
    { title: "BUSOSHOKU", jaTitle: "武装色", type: "Armament Haki", desc: "Lets the user create a natural armor of spiritual energy to defend and strike.", color: "text-crimson", glow: "shadow-crimson/20" },
    { title: "HAOSHOKU", jaTitle: "覇王色", type: "Conqueror's Haki", desc: "The rarest form. The power to overpower the will of others through sheer presence.", color: "text-nika", glow: "shadow-nika/20" }
  ];

  return (
    <section className="py-40 bg-abyssal relative overflow-hidden">
      {/* Background Atmosphere */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-radial-gradient from-nika/5 via-transparent to-transparent opacity-50 pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-24 flex flex-col md:flex-row justify-between items-end gap-10">
          <div>
            <span className="text-nika font-bold tracking-[0.5em] uppercase text-[10px] block mb-4">Internal Manifest</span>
            <h2 className="text-5xl md:text-8xl font-black">THE SOURCE <br /> OF POWER.</h2>
          </div>
          <p className="text-lunar/40 text-sm max-w-xs italic leading-relaxed">
            "Only those who have absolute conviction can reach the pinnacle of strength in these chaotic seas."
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {powers.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className="group relative"
            >
              <div className="relative p-10 h-full rounded-[2rem] bg-white/[0.02] backdrop-blur-3xl border border-white/5 hover:border-nika/30 transition-all duration-700 overflow-hidden flex flex-col">
                {/* Decorative Japanese Title */}
                <span className="absolute -top-4 -right-4 text-8xl font-black text-white/[0.03] select-none group-hover:text-nika/[0.05] transition-colors duration-700">
                  {p.jaTitle}
                </span>

                <div className="relative z-10">
                  <span className={`text-[10px] font-bold uppercase tracking-[0.3em] block mb-6 px-3 py-1 rounded-full border border-current w-fit ${p.color}`}>
                    {p.type}
                  </span>
                  
                  <h3 className="text-3xl font-black mb-8 leading-tight group-hover:text-nika transition-colors duration-500">
                    {p.title}
                  </h3>
                  
                  <div className="h-0.5 w-12 bg-nika mb-10 group-hover:w-full transition-all duration-700 ease-in-out" />
                  
                  <p className="text-lunar/50 text-sm leading-relaxed mb-auto">
                    {p.desc}
                  </p>
                </div>

                {/* Corner Decoration */}
                <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className={`w-2 h-2 rounded-full animate-pulse ${p.color === 'text-crimson' ? 'bg-crimson shadow-[0_0_15px_rgba(239,68,68,0.8)]' : 'bg-nika shadow-[0_0_15px_rgba(255,255,255,0.8)]'}`} />
                </div>
              </div>

              {/* Background Glow on Hover */}
              <div className={`absolute inset-0 -z-10 bg-gradient-to-br from-nika/10 to-transparent opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-700 ${p.glow}`} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const TestimonialCard = ({ author, role, quote, color, stars }: { author: string; role: string; quote: string; color: string; stars: number }) => (
  <div className="flex-shrink-0 w-[450px] p-10 rounded-[2.5rem] bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-nika/40 transition-all duration-500 group">
    <div className="flex gap-1 mb-6">
      {[...Array(stars)].map((_, i) => (
        <Star key={i} size={14} className="fill-nika text-nika" />
      ))}
    </div>
    <p className="text-lg md:text-xl text-lunar/80 leading-relaxed mb-8 font-medium italic">"{quote}"</p>
    <div className="flex items-center gap-4">
      <div className={`w-10 h-10 rounded-full bg-gradient-to-br from-abyssal to-lunar/20 flex items-center justify-center font-bold text-xs ${color}`}>
        {author[0]}
      </div>
      <div className="flex flex-col">
        <span className="font-bold text-sm tracking-wide text-white uppercase">{author}</span>
        <span className="text-[10px] text-lunar/40 uppercase tracking-[0.2em]">{role}</span>
      </div>
    </div>
  </div>
);

const TestimonialsSection = () => {
  const row1 = [
    { author: "Marcus V.", role: "Story Enthusiast", stars: 5, quote: "The world-building is unparalleled. Every island feels like a living, breathing ecosystem with a history that spans centuries.", color: "text-nika" },
    { author: "Elenna R.", role: "Anime Critic", stars: 5, quote: "I came for the action, but stayed for the heart. No other story has made me laugh and cry so intensely in a single arc.", color: "text-crimson" },
    { author: "Kai 0.", role: "Manga Collector", stars: 5, quote: "The way Oda-sensei foreshadows events decades in advance is genius. Re-reading it is a completely different experience.", color: "text-lunar/60" },
    { author: "Sarah P.", role: "Global Fan", stars: 5, quote: "It's more than just an anime; it's a testament to the power of dreams and the endurance of the human spirit.", color: "text-nika" },
  ];

  const row2 = [
    { author: "Hiroshi T.", role: "Director", stars: 5, quote: "The 'Will of D' and the Ancient Century mysteries keep me up at night. It's the ultimate epic of our generation.", color: "text-crimson" },
    { author: "Jin W.", role: "Artist", stars: 5, quote: "From the bento-box character designs to the grand architectural marvels, the visual imagination here is limitless.", color: "text-lunar/60" },
    { author: "Aria M.", role: "Writer", stars: 5, quote: "Long-term storytelling at its absolute peak. The character growth of the Straw Hats is beautifully paced and earned.", color: "text-nika" },
    { author: "David K.", role: "Series Veteran", stars: 5, quote: "After 1000+ episodes, it still finds ways to surprise me. A masterpiece that only gets better with time.", color: "text-crimson" },
  ];

  return (
    <section className="py-32 bg-abyssal overflow-hidden relative">
      <div className="container mx-auto px-6 mb-20 text-center">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-nika font-bold tracking-[0.5rem] uppercase text-[10px] block mb-4"
        >
          World Reception
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-display"
        >
          THE GREATEST STORY <br /> EVER TOLD.
        </motion.h2>
      </div>

      <div className="relative space-y-8">
        {/* Row 1: Moving Left */}
        <div className="flex gap-8 overflow-hidden pointer-events-none">
          <motion.div 
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="flex gap-8 pointer-events-auto"
          >
            {[...row1, ...row1].map((t, i) => (
              <TestimonialCard key={i} {...t} />
            ))}
          </motion.div>
        </div>

        {/* Row 2: Moving Right */}
        <div className="flex gap-8 overflow-hidden pointer-events-none">
          <motion.div 
            animate={{ x: ["-50%", "0%"] }}
            transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
            className="flex gap-8 pointer-events-auto"
          >
            {[...row2, ...row2].map((t, i) => (
              <TestimonialCard key={i} {...t} />
            ))}
          </motion.div>
        </div>

        {/* Edge Gradient Fades */}
        <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-abyssal to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-abyssal to-transparent z-10 pointer-events-none" />
      </div>
    </section>
  );
};

const HorizontalScroll = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-85%"]);
  const orbScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.2, 0.8]);
  const orbX = useTransform(scrollYProgress, [0, 1], ["10%", "90%"]);
  
  // Spring for smoother progress
  const progressWidth = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const loreItems = [
    {
      tag: "THE ANCIENT CENTURY",
      title: "THE PONEGLYPHS",
      jaTitle: "歴史の本文",
      desc: "Uncover the truth written in stone. The history they tried to erase remains alive in these indestructible monuments.",
      type: "info",
      color: "lunar"
    },
    {
      img: "/new world/Poneglyph.jpg",
      quote: "Inherited Will, The Destiny of the Age, and The Dreams of the People. As long as people continue to pursue the meaning of Freedom...",
      jaQuote: "受け継がれる意志",
      type: "image"
    },
    {
      tag: "THE PROPHECY",
      title: "SUN GOD NIKA",
      jaTitle: "太陽の神ニカ",
      desc: "The warrior of liberation. He who brings smiles to the suffering and dances to the heartbeat of freedom, the Drums of Liberation.",
      type: "info",
      color: "nika"
    },
    {
      img: "/new world/SUN GOD NIKA.webp",
      quote: "He brings a smile to people everywhere... the Warrior of Liberation... also known as... Nika!",
      jaQuote: "解放の戦士",
      type: "image"
    },
    {
      tag: "THE TABOO",
      title: "ANCIENT WEAPONS",
      jaTitle: "古代兵器",
      desc: "Pluton, Poseidon, Uranus. Powers that can reshape the world's geography or sink entire nations into the abyss.",
      type: "info",
      color: "crimson"
    },
    {
      img: "/new world/ANCIENT WEAPONS.jpg",
      quote: "One weapon can destroy a whole island with a single blast. The world trembles at the mention of their awakening.",
      jaQuote: "プルトン・ポセイドン・ウラヌス",
      type: "image"
    },
    {
      tag: "THE LEGACY",
      title: "WILL OF D.",
      jaTitle: "Ｄの意志",
      desc: "An eternal flame passed down through generations. A natural enemy of the Gods who wait for the world's dawn.",
      type: "info",
      color: "lunar"
    },
    {
      img: "/new world/WILL OF D..jpg",
      quote: "D will always cause a storm. It is the natural enemy of the Gods.",
      jaQuote: "神の天敵",
      type: "image"
    },
    {
      tag: "THE DESTINATION",
      title: "LAUGH TALE",
      jaTitle: "ラフテル",
      desc: "The island at the end of the world. Where Joy Boy left everything this world has to offer in a tale full of laughs.",
      type: "info",
      color: "nika"
    },
    {
      img: "/new world/LAUGH TALE.jpg",
      quote: "Joy Boy, I... I wish I'd been born in your era! This is quite the treasure you've left behind! A tale full of laughs!",
      jaQuote: "ジョイボーイ",
      type: "image"
    }
  ];

  return (
    <motion.section ref={targetRef} className="relative h-[600vh] bg-abyssal">
      {/* Background Cinematic Atmosphere */}
      <div className="sticky top-0 h-screen w-full overflow-hidden pointer-events-none">
        <motion.div 
          style={{ scale: orbScale, left: orbX }}
          className="absolute top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-nika/5 blur-[150px] rounded-full"
        />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10" />
      </div>

      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        {/* Progress Bar (Log Pose inspired) */}
        <div className="absolute bottom-20 left-20 right-20 h-px bg-white/10 z-50">
          <motion.div 
            style={{ width: useTransform(progressWidth, (v) => `${v * 100}%`) }}
            className="absolute top-0 left-0 h-full bg-nika shadow-[0_0_10px_rgba(255,255,255,0.5)]"
          />
          <div className="absolute -top-6 left-0 text-[10px] tracking-[0.3em] font-bold text-lunar/40 uppercase">Fishman Island</div>
          <div className="absolute -top-6 right-0 text-[10px] tracking-[0.3em] font-bold text-nika uppercase">Laugh Tale</div>
        </div>

        <motion.div style={{ x }} className="flex gap-40 px-[10vw] items-center">
          <div className="flex-shrink-0 flex flex-col items-start mr-40">
            <span className="text-nika font-bold tracking-[1rem] uppercase text-xs mb-6">Chapter II</span>
            <h2 className="text-[12vw] leading-none font-black text-lunar whitespace-nowrap bg-clip-text text-transparent bg-gradient-to-b from-white to-white/10">
              THE NEW <br /> WORLD.
            </h2>
          </div>
          
          {loreItems.map((item, i) => {
            if (item.type === "image") {
              return (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8 }}
                  className="flex-shrink-0 w-[900px] aspect-video relative group rounded-[2rem] overflow-hidden shadow-2xl border border-white/5"
                >
                  <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-[2000ms]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-abyssal via-abyssal/40 to-transparent flex flex-col justify-end p-16 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                    <span className="text-nika/30 text-8xl font-black absolute top-10 right-10 select-none">{item.jaQuote}</span>
                    <p className="text-3xl font-display italic leading-relaxed text-white max-w-2xl relative z-10">"{item.quote}"</p>
                    <div className="h-0.5 w-12 bg-nika mt-8 transform origin-left group-hover:scale-x-[3] transition-transform duration-1000" />
                  </div>
                </motion.div>
              );
            }
            return (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className={`flex-shrink-0 w-[550px] aspect-[4/5] p-16 flex flex-col justify-between rounded-[3rem] backdrop-blur-2xl border relative overflow-hidden group hover:-translate-y-4 transition-transform duration-700 ${
                  item.color === 'nika' ? 'bg-nika/5 border-nika/20' : 
                  item.color === 'crimson' ? 'bg-crimson/5 border-crimson/20' : 
                  'bg-white/[0.03] border-white/10'
                }`}
              >
                <span className="absolute -bottom-10 -right-10 text-[12rem] font-black text-white/[0.02] select-none group-hover:text-white/[0.05] transition-colors">
                  {item.jaTitle}
                </span>

                <div className="relative z-10">
                  <span className={`font-bold tracking-[0.4em] uppercase text-[10px] mb-8 block ${
                    item.color === 'nika' ? 'text-nika' : 
                    item.color === 'crimson' ? 'text-crimson' : 
                    'text-lunar/40'
                  }`}>
                    {item.tag}
                  </span>
                  <h3 className={`text-6xl font-black mb-8 leading-[0.9] ${item.color === 'nika' ? 'text-nika' : 'text-white'}`}>
                    {item.title.split(' ').map((word, idx) => (
                      <span key={idx} className="block">{word}</span>
                    ))}
                  </h3>
                </div>

                <div className="relative z-10">
                  <div className={`h-1 w-12 mb-8 ${item.color === 'nika' ? 'bg-nika' : item.color === 'crimson' ? 'bg-crimson' : 'bg-lunar/20'}`} />
                  <p className={`${item.color === 'nika' ? 'text-nika/60' : item.color === 'crimson' ? 'text-crimson/60' : 'text-lunar/40'} text-lg leading-relaxed font-medium italic`}>
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}

          <div className="flex-shrink-0 w-screen flex flex-col items-center justify-center text-center px-40">
            <h3 className="text-nika font-black text-2xl tracking-[0.6em] mb-10 uppercase">The Final Frontier</h3>
            <p className="text-6xl md:text-8xl font-display leading-tight italic text-white/20">
              "When you find that island... <br /> you will surely laugh."
            </p>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default function App() {
  const [isMuted, setIsMuted] = useState(true);

  return (
    <main className="relative selection:bg-nika selection:text-abyssal bg-abyssal">
      
      {/* HUD Elements */}
      <div className="fixed top-10 left-10 z-[100] flex items-center gap-4">
        <h1 className="text-xl md:text-2xl tracking-[0.3em] text-lunar font-black drop-shadow-lg">ONE PIECE</h1>
      </div>

      <div className="fixed top-10 right-10 z-[100] flex items-center gap-6">
        <button onClick={() => setIsMuted(!isMuted)} className="text-lunar/50 hover:text-nika transition-colors">
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
        <button className="text-lunar/50 hover:text-nika transition-colors">
          <Search size={20} />
        </button>
        <button className="text-lunar/50 hover:text-nika transition-colors">
          <Menu size={20} />
        </button>
      </div>
      
      <Hero />
      <Introduction />
      <CharacterShowcase />
      <PowersSection />
      <TestimonialsSection />
      <HorizontalScroll />

      {/* Floating CTA */}
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-10 right-10 z-50 bg-crimson px-10 py-4 font-black tracking-widest uppercase text-xs shadow-2xl shadow-crimson/20"
      >
        Begin The Voyage
      </motion.button>

      {/* Footer */}
      <footer className="py-20 border-t border-lunar/5 text-center text-lunar/20">
        <p className="text-[10px] tracking-[0.5em] uppercase">TO BE CONTINUED...</p>
      </footer>
    </main>
  );
}
