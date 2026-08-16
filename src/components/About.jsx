import React, { useEffect, useRef } from 'react';
import aboutImage from '../assets/portrait/bhavani_portrait.png';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const coreSkills = ["Python", "Machine Learning", "Deep Learning", "NLP", "Generative AI", "LLMs", "Scikit-learn", "TensorFlow", "PyTorch"];
const dataSkills = ["SQL", "Pandas", "NumPy", "Data Analysis", "Data Visualization", "Statistics", "Power BI"];
const genaiSkills = ["LangChain", "OpenAI API", "Hugging Face", "Prompt Engineering", "RAG", "Vector Databases", "FastAPI"];
const toolsSkills = ["Git", "GitHub", "Docker", "Jupyter Notebook", "VS Code", "Streamlit", "Google Colab"];

const aboutWords = [
  { text: "Hey," }, { text: "I'm" },
  { text: "Bhavani.", className: "font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400" },
  { text: "A" }, { text: "final-year" }, { text: "AI" }, { text: "&" }, { text: "Machine" }, { text: "Learning" }, { text: "student" }, { text: "passionate" }, { text: "about" }, { text: "building" }, { text: "practical" }, { text: "AI" }, { text: "solutions" }, { text: "that" }, { text: "solve" }, { text: "real" }, { text: "problems." },
  { text: "I" }, { text: "work" }, { text: "across" }, { text: "the" }, { text: "full" }, { text: "AI" }, { text: "pipeline" }, { text: "—" }, { text: "from" }, { text: "data" }, { text: "to" }, { text: "deployment" }, { text: "—" }, { text: "using" },
  { text: "Machine Learning,", className: "text-white font-medium" },
  { text: "NLP,", className: "text-white font-medium" },
  { text: "Generative AI,", className: "text-white font-medium" },
  { text: "and" }, { text: "backend" }, { text: "tools" }, { text: "like" },
  { text: "FastAPI", className: "text-white font-medium" },
  { text: "and" },
  { text: "SQL.", className: "text-white font-medium" },
  { text: "I" }, { text: "care" }, { text: "about" }, { text: "clean" }, { text: "code," }, { text: "sound" }, { text: "data," }, { text: "and" }, { text: "models" }, { text: "that" }, { text: "hold" }, { text: "up" }, { text: "outside" }, { text: "a" }, { text: "notebook" }, { text: "—" }, { text: "and" }, { text: "I'm" }, { text: "always" }, { text: "deepening" }, { text: "my" }, { text: "grasp" }, { text: "of" },
  { text: "Data Science", className: "text-white font-medium" },
  { text: "and" },
  { text: "GenAI.", className: "text-white font-medium" }
];

const About = () => {
  const textRef = useRef(null);
  const introMobileRef = useRef(null);
  const introDesktopRef = useRef(null);

  useEffect(() => {
    const headings = [introMobileRef.current, introDesktopRef.current];
    
    headings.forEach((heading) => {
      if (heading) {
        gsap.fromTo(
          heading,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: heading,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    });

    if (textRef.current) {
      const words = textRef.current.querySelectorAll('.word');
      gsap.fromTo(
        words,
        { color: '#52525b', opacity: 0.2 },
        {
          color: '#ffffff',
          opacity: 1,
          stagger: 0.1,
          scrollTrigger: {
            trigger: textRef.current,
            start: 'top 85%',
            end: 'bottom 50%',
            scrub: true,
          },
        }
      );
    }
  }, []);

  return (
    <section id="about" className="min-h-screen bg-[#050505] text-white pt-24 pb-0 px-6 md:px-16 flex flex-col justify-between relative overflow-hidden">


      <div className="max-w-7xl mx-auto w-full z-10">

        {/* Mobile Intro Text (Visible only on mobile/tablet) */}
        <h2 ref={introMobileRef} className="lg:hidden text-center text-[18vw] md:text-[8rem] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-800 drop-shadow-2xl leading-none mb-10 md:mb-16">
          Intro
        </h2>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 lg:gap-24 items-center">

          {/* Left Column - Image */}
          <div className="flex justify-center lg:justify-start pl-0 lg:pl-20">
            <img
              src={aboutImage}
              alt="Bhavani Tippanwar — AI Engineer"
              className="w-48 md:w-56 lg:w-64 object-contain drop-shadow-2xl animate-[float_7s_ease-in-out_infinite]"
            />
          </div>

          {/* Right Column - Text Content */}
          <div className="flex flex-col justify-center space-y-8 z-10 w-full px-4 md:px-0">
            {/* Desktop Intro Text (Visible only on desktop) */}
            <h2 ref={introDesktopRef} className="hidden lg:block text-[11rem] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-800 drop-shadow-2xl leading-none">
              Intro
            </h2>
            <div className="relative bg-white/5 backdrop-blur-md p-6 md:p-10 rounded-3xl border border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:bg-white/[0.07] transition-colors duration-300 text-center lg:text-left">
              <p ref={textRef} className="text-gray-300 text-base md:text-lg lg:text-xl leading-relaxed font-light">
                {aboutWords.map((wordObj, index) => (
                  <React.Fragment key={index}>
                    <span className={`word ${wordObj.className || ''}`}>
                      {wordObj.text}
                    </span>
                    {index < aboutWords.length - 1 && " "}
                  </React.Fragment>
                ))}
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Scrolling Skills Marquee */}
      <div className="flex flex-col border-t border-white/5 bg-[#030303] py-4 mt-auto -mx-6 md:-mx-16">
        {/* First Row */}
        <div className="flex overflow-hidden whitespace-nowrap mb-2">
          <div className="flex animate-marquee w-max">
            {[...coreSkills, ...coreSkills, ...coreSkills, ...coreSkills].map((item, i) => (
              <div key={`core-${i}`} className="flex items-center">
                <span className="text-gray-400 font-medium tracking-widest px-4 md:px-8 text-sm md:text-lg">{item}</span>
                <span className="text-gray-700 font-bold px-2 md:px-4">.</span>
              </div>
            ))}
          </div>
        </div>
        {/* Second Row */}
        <div className="flex overflow-hidden whitespace-nowrap">
          <div className="flex animate-marquee-reverse w-max">
            {[...dataSkills, ...dataSkills, ...dataSkills, ...dataSkills].map((item, i) => (
              <div key={`data-${i}`} className="flex items-center">
                <span className="text-gray-400 font-medium tracking-widest px-4 md:px-8 text-sm md:text-lg">{item}</span>
                <span className="text-gray-700 font-bold px-2 md:px-4">.</span>
              </div>
            ))}
          </div>
        </div>
        {/* Third Row */}
        <div className="flex overflow-hidden whitespace-nowrap mt-2">
          <div className="flex animate-marquee w-max">
            {[...genaiSkills, ...genaiSkills, ...genaiSkills, ...genaiSkills].map((item, i) => (
              <div key={`genai-${i}`} className="flex items-center">
                <span className="text-gray-400 font-medium tracking-widest px-4 md:px-8 text-sm md:text-lg">{item}</span>
                <span className="text-gray-700 font-bold px-2 md:px-4">.</span>
              </div>
            ))}
          </div>
        </div>
        {/* Fourth Row */}
        <div className="flex overflow-hidden whitespace-nowrap mt-2">
          <div className="flex animate-marquee-reverse w-max">
            {[...toolsSkills, ...toolsSkills, ...toolsSkills, ...toolsSkills].map((item, i) => (
              <div key={`tools-${i}`} className="flex items-center">
                <span className="text-gray-400 font-medium tracking-widest px-4 md:px-8 text-sm md:text-lg">{item}</span>
                <span className="text-gray-700 font-bold px-2 md:px-4">.</span>
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
};

export default About;
