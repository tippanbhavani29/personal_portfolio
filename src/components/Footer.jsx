const Footer = () => {
  const email = import.meta.env.VITE_CONTACT_EMAIL || 'tippanbhavani@gmail.com';

  return (
    <footer className="relative bg-black text-white py-16 md:py-24 px-6 md:px-16 min-h-[50vh] md:min-h-[60vh] flex flex-col justify-between overflow-hidden">
      {/* Background Glow (CSS recreation of the original lime radial glow) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            background: 'radial-gradient(ellipse 80% 50% at 50% 100%, rgba(204,255,0,0.35) 0%, rgba(76,110,0,0.18) 35%, rgba(0,0,0,0) 70%)'
          }}
        />
        {/* Dark overlay at the top to blend the background smoothly */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/50 to-transparent"></div>
      </div>

      <div className="relative z-10 flex flex-col h-full justify-between">

        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-8 gap-10">
          <div className="flex flex-col gap-6 w-full md:w-auto">
            <div>
              <p className="text-gray-400 text-sm mb-2">Connect with me</p>
              <a href={`mailto:${email}`} className="text-xl md:text-5xl font-medium hover:text-gray-300 transition-colors break-words">
                {email}
              </a>
            </div>

            <div className="flex flex-wrap gap-6 text-sm text-gray-300 mt-4">
              <a href="#home" className="hover:text-white transition-colors">Home</a>
              <a href="#about" className="hover:text-white transition-colors">About</a>
              <a href="#skills" className="hover:text-white transition-colors">Skills</a>
              <a href="#project" className="hover:text-white transition-colors">Projects</a>
              <a href="#certifications" className="hover:text-white transition-colors">Certifications</a>
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end text-left md:text-right w-full md:w-auto mt-4 md:mt-0">
            <h3 className="text-lg md:text-2xl font-medium mb-2">Let's build something intelligent</h3>
            <p className="text-gray-400 text-sm mb-6 max-w-xs">
              Open to AI/ML Engineer, Data Scientist, and GenAI Developer roles and collaborations.
            </p>
            <a href="#contact" className="bg-white text-black px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors">
              Get in touch
            </a>
          </div>
        </div>

        {/* Middle Section - Socials */}
        <div className="flex flex-wrap justify-between items-center py-6 border-t border-white/10 mb-4 text-sm md:text-lg font-medium">
          <a href="https://github.com/tippanbhavani29" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300 transition-colors">Github</a>
          <a href="https://www.linkedin.com/in/tippan-bhavani-lokesh-a2a1a734b" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300 transition-colors">LinkedIn</a>
        </div>

        {/* Huge Text Section */}
        <div className="w-full text-center flex-1 flex items-center justify-center min-h-0 py-8">
          <h1 className="text-[12vw] font-bold leading-none tracking-tighter" style={{ fontFamily: 'Inter, sans-serif' }}>
            BHAVANI
          </h1>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 mt-auto pt-6">
          <p>© {new Date().getFullYear()} Bhavani Tippanwar. All Rights Reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms and conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
