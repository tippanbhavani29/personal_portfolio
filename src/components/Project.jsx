import React from 'react';
import careersenseImg from '../assets/project_assets/careersense.svg';
import pradarshImg from '../assets/project_assets/pradarsh.svg';
import cateringImg from '../assets/project_assets/catering.svg';
import resumeImg from '../assets/project_assets/resume_screening.svg';
import docmindImg from '../assets/project_assets/docmind.svg';
import cryptoImg from '../assets/project_assets/crypto_tracker.svg';
import stockImg from '../assets/project_assets/stock_trading.svg';
import loanImg from '../assets/project_assets/loan_prediction.svg';

const GITHUB_PROFILE = 'https://github.com/tippanbhavani29';

const projects = [
  {
    name: 'CareerSense AI',
    title: (
      <>
        CAREERSENSE <span className="font-light italic text-gray-300 lowercase font-serif">ai</span>
      </>
    ),
    description: "An AI-driven career guidance platform that analyzes a user's skills, interests, and background using NLP and machine learning to recommend suitable career paths and highlight skill gaps — built to make career decisions more data-informed and less guesswork.",
    image: careersenseImg,
    github: GITHUB_PROFILE
  },
  {
    name: 'Pradarsh',
    title: (
      <>
        PRADARSH
      </>
    ),
    description: "A showcasing platform built to present projects, work, and ideas in a clean, structured, and interactive way — designed to make it easy for an audience to explore and understand what's being presented.",
    image: pradarshImg,
    github: GITHUB_PROFILE
  },
  {
    name: 'Catering Management System',
    title: (
      <>
        CATERING <br />
        MANAGEMENT SYSTEM
      </>
    ),
    description: "A full-stack catering management application handling orders, menus, and event bookings end-to-end, backed by a relational database with SQL — built to strengthen backend architecture, data modeling, and system design fundamentals.",
    image: cateringImg,
    github: GITHUB_PROFILE
  },
  {
    name: 'AI Resume Screening',
    title: (
      <>
        AI RESUME<br />
        SCREENING
      </>
    ),
    description: "An NLP-powered resume screening system that parses resumes, extracts key candidate signals, and ranks them against job descriptions — built to help recruiters shortlist qualified candidates faster and more consistently.",
    image: resumeImg,
    github: GITHUB_PROFILE
  },
  {
    name: 'DocMind',
    title: (
      <>
        DOC<span className="font-light italic text-gray-300 lowercase font-serif">mind</span>
      </>
    ),
    description: "An AI-powered document assistant that lets users query, summarize, and extract answers directly from their own documents using NLP and LLM-based retrieval — turning static files into something you can actually have a conversation with.",
    image: docmindImg,
    github: GITHUB_PROFILE
  },
  {
    name: 'Crypto Tracker',
    title: (
      <>
        CRYPTO <span className="font-light italic text-gray-300 lowercase font-serif">tracker</span>
      </>
    ),
    description: "A full-stack Python web app that tracks live cryptocurrency prices and market movement, giving users a clean dashboard to monitor coins in real time — built to practice API integration, data handling, and responsive frontend design.",
    image: cryptoImg,
    github: GITHUB_PROFILE
  },
  {
    name: 'Stock Buy & Sell',
    title: (
      <>
        STOCK BUY <br />
        & SELL
      </>
    ),
    description: "A full-stack Python application for simulating stock trading — tracking prices, executing buy/sell actions, and visualizing portfolio performance over time — built to strengthen full-stack architecture and working with financial/time-series data.",
    image: stockImg,
    github: GITHUB_PROFILE
  },
  {
    name: 'Loan Prediction',
    title: (
      <>
        LOAN <span className="font-light italic text-gray-300 lowercase font-serif">prediction</span>
      </>
    ),
    description: "A machine learning model that predicts loan approval likelihood based on applicant data such as income, credit history, and loan amount — wrapped in a full-stack Python app so users can submit an application and get an instant, data-driven prediction.",
    image: loanImg,
    github: GITHUB_PROFILE
  }
];

const Project = ({ onCtaClick }) => {
  return (
    <div id="project" className="bg-[#050505] w-full text-white pt-10 md:pt-20 pb-24 px-6 md:px-16">

      {/* Top Header Section */}
      <div className="flex flex-col lg:flex-row justify-between items-start w-full z-10 gap-12 lg:gap-0 mb-20 lg:mb-32">

        {/* Left Giant Title */}
        <div className="w-full lg:w-7/12 overflow-visible">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-800 drop-shadow-2xl leading-[0.9] uppercase flex items-center gap-3 whitespace-nowrap">
            Selected
            <span className="font-light italic text-gray-300 lowercase font-serif pr-4 pt-2 md:pt-4">work</span>
          </h2>
        </div>

        {/* Right Description */}
        <div className="w-full lg:w-4/12 flex flex-col items-start lg:mt-4">
          <p className="text-gray-300 text-sm md:text-base font-light leading-relaxed mb-8">
            A selection of AI and machine learning projects spanning NLP, generative AI, and full-stack development — each one built to solve a real, practical problem end-to-end.
          </p>
          <a href={GITHUB_PROFILE} target="_blank" rel="noopener noreferrer" className="cursor-pointer px-6 py-2.5 rounded-full border border-[#ccff00] bg-[#ccff00] text-black font-medium text-xs md:text-sm hover:bg-[#b3e600] hover:border-[#b3e600] transition-colors flex items-center gap-2">
            View GitHub
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
            </svg>
          </a>
        </div>
      </div>

      {/* Projects Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
        {projects.map((proj, idx) => {
          return (
            <div key={proj.name} className="flex flex-col bg-[#0a0a0a] border border-white/5 rounded-lg overflow-hidden hover:border-white/15 hover:bg-[#0f0f0f] transition-all duration-300 group h-full">

              {/* Image Container */}
              <div className="w-full overflow-hidden relative aspect-[16/10] bg-[#111] border-b border-white/5">
                <img
                  src={proj.image}
                  alt={proj.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                />
              </div>

              {/* Text Side */}
              <div className="w-full flex flex-col p-6 md:p-8 flex-grow">
                <span className="text-[#ccff00] text-xs font-bold tracking-widest uppercase mb-3">
                  0{idx + 1}
                </span>
                <h3 className="text-xl md:text-2xl font-black tracking-tight text-white leading-snug uppercase mb-4 min-h-[56px] flex items-center">
                  {proj.title}
                </h3>
                <p className="text-gray-400 text-xs md:text-sm font-light leading-relaxed mb-8 flex-grow">
                  {proj.description}
                </p>

                <div className="flex items-center gap-4 mt-auto">
                  <a href={proj.github} target="_blank" rel="noopener noreferrer" className="cursor-pointer px-5 py-2.5 rounded-full border border-white/20 text-white text-xs hover:bg-white hover:text-black transition-colors inline-flex items-center gap-2">
                    GitHub
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                    </svg>
                  </a>
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};

export default Project;
