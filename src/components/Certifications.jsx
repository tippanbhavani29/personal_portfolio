import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const certifications = [
  {
    issuer: 'AWS Academy',
    title: 'Machine Learning Foundations — Training Badge',
    meta: '20 hours · Issued Jul 2026',
    link: 'https://www.credly.com/go/0gzgZCCT',
    linkLabel: 'View badge'
  },
  {
    issuer: 'AICTE · EduSkills · Google for Developers',
    title: 'AI-ML Virtual Internship — CVR College of Engineering',
    meta: '10-week program · Oct–Dec 2025 · Grade: O (Outstanding)',
  },
  {
    issuer: 'Oracle Academy',
    title: 'Database Programming with SQL',
    meta: 'Awarded Dec 2024',
  },
  {
    issuer: 'Oracle Academy',
    title: 'Database Design',
    meta: 'Awarded Dec 2024',
  },
  {
    issuer: 'Oracle University',
    title: 'Oracle Cloud Infrastructure 2025 Certified Foundations Associate',
    meta: 'Issued Jun 2026 · Valid through Jun 2028',
  },
  {
    issuer: 'Oracle University',
    title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
    meta: 'Issued Jun 2026 · Valid through Jun 2028',
  },
  {
    issuer: 'GeeksforGeeks',
    title: 'Python Skill Up',
    meta: 'Course completed',
  },
  {
    issuer: 'Udemy',
    title: 'The Complete Full-Stack Web Development Bootcamp',
    meta: '61.5 hours · Mar 2025 · Instructor: Dr. Angela Yu',
  },
  {
    issuer: 'Tata · Forage',
    title: 'Data Visualisation: Empowering Business with Effective Insights',
    meta: 'Job simulation · Jul 2025',
  },
  {
    issuer: 'Snowflake',
    title: 'Agents & Governed AI — Certificate of Attendance',
    meta: 'Jul 2026',
  },
];

const CertBadgeIcon = () => (
  <svg viewBox="0 0 40 40" className="w-8 h-8 md:w-9 md:h-9 shrink-0" fill="none">
    <circle cx="20" cy="15" r="10" fill="none" stroke="#ccff00" strokeWidth="1.5" opacity="0.9" />
    <path d="M20 8 L21.8 12 L26 12.6 L23 15.6 L23.7 20 L20 17.9 L16.3 20 L17 15.6 L14 12.6 L18.2 12 Z" fill="#ccff00" opacity="0.9" />
    <path d="M14 23 L11 33 L20 29.5 L29 33 L26 23" fill="none" stroke="#ccff00" strokeWidth="1.5" opacity="0.5" />
  </svg>
);

const Certifications = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const cardsRef = useRef([]);
  cardsRef.current = [];

  const addToRefs = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(titleRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: titleRef.current, start: 'top 85%', toggleActions: 'play none none reverse' }
        }
      );
      gsap.fromTo(cardsRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none reverse' }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="certifications" ref={sectionRef} className="bg-[#050505] text-white py-20 md:py-28 px-6 md:px-16">
      <div className="mb-14 md:mb-20">
        <h2 ref={titleRef} className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-800 drop-shadow-2xl leading-[0.95] uppercase">
          Certifications <span className="font-light italic text-gray-300 lowercase font-serif">&amp; achievements</span>
        </h2>
        <p className="text-gray-400 text-sm md:text-base font-light mt-6 max-w-xl">
          Coursework, cloud/ML certifications, and internships completed alongside my degree.
        </p>
      </div>

      {/* Achievement stat strip */}
      <div className="flex flex-wrap gap-6 md:gap-10 mb-16 md:mb-20 pb-10 border-b border-white/10">
        <div>
          <p className="text-3xl md:text-5xl font-black text-[#ccff00]">300+</p>
          <p className="text-gray-400 text-xs md:text-sm mt-1 tracking-wide">LeetCode problems solved</p>
        </div>
        <div>
          <p className="text-3xl md:text-5xl font-black text-white">50 &amp; 100</p>
          <p className="text-gray-400 text-xs md:text-sm mt-1 tracking-wide">Day streak badges on LeetCode</p>
        </div>
        <div>
          <p className="text-3xl md:text-5xl font-black text-white">{certifications.length}+</p>
          <p className="text-gray-400 text-xs md:text-sm mt-1 tracking-wide">Certifications &amp; internships</p>
        </div>
      </div>

      {/* Certification cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        {certifications.map((cert, idx) => (
          <div
            key={idx}
            ref={addToRefs}
            className="group border border-white/10 rounded-xl p-6 bg-white/[0.02] hover:bg-white/[0.05] hover:border-[#ccff00]/30 transition-all duration-300 flex flex-col"
          >
            <div className="flex items-start justify-between mb-4">
              <CertBadgeIcon />
              {cert.link && (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] md:text-xs text-gray-400 group-hover:text-[#ccff00] transition-colors underline decoration-dotted underline-offset-4"
                >
                  {cert.linkLabel || 'Verify'}
                </a>
              )}
            </div>
            <p className="text-[#ccff00] text-[11px] md:text-xs font-bold tracking-widest uppercase mb-2">
              {cert.issuer}
            </p>
            <h3 className="text-white text-base md:text-lg font-medium leading-snug mb-3">
              {cert.title}
            </h3>
            <p className="text-gray-500 text-xs md:text-sm mt-auto pt-2">
              {cert.meta}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
