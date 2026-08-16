import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';

const ContactSection = () => {
    const formRef = useRef();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [statusMessage, setStatusMessage] = useState({ text: '', type: '' });

    const sendEmail = (e) => {
        e.preventDefault();
        
        const formData = new FormData(formRef.current);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');
        const phone = formData.get('phone') || '';
        const subject = formData.get('subject') || 'Portfolio Contact';
        
        if (!name || !email || !message) {
            setStatusMessage({ text: 'Please fill in all required fields.', type: 'error' });
            return;
        }

        setIsSubmitting(true);
        setStatusMessage({ text: '', type: '' });

        const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
        const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
        const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

        const isEmailJsConfigured = serviceId && templateId && publicKey && 
                                    !serviceId.includes('your_') && 
                                    !templateId.includes('your_') && 
                                    !publicKey.includes('your_');

        if (!isEmailJsConfigured) {
            // Fallback: send via mailto
            const mailtoEmail = import.meta.env.VITE_CONTACT_EMAIL || 'tippanbhavani@gmail.com';
            const body = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}`;
            const mailtoUrl = `mailto:${mailtoEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            
            window.location.href = mailtoUrl;
            setStatusMessage({ text: 'Redirecting to your email client to send the message...', type: 'success' });
            formRef.current.reset();
            setIsSubmitting(false);
            return;
        }

        emailjs.sendForm(
            serviceId,
            templateId,
            formRef.current,
            publicKey
        )
        .then(() => {
            setStatusMessage({ text: 'Message sent successfully!', type: 'success' });
            formRef.current.reset();
        })
        .catch((error) => {
            console.error('EmailJS error:', error);
            // On failure, offer a mailto backup
            const mailtoEmail = import.meta.env.VITE_CONTACT_EMAIL || 'tippanbhavani@gmail.com';
            const body = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}`;
            const mailtoUrl = `mailto:${mailtoEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            
            setStatusMessage({ 
                text: (
                    <span>
                        Failed to send automatically. Please{' '}
                        <a href={mailtoUrl} className="underline text-[#ccff00]">click here to send via email client</a>.
                    </span>
                ), 
                type: 'error' 
            });
        })
        .finally(() => {
            setIsSubmitting(false);
        });
    };

    return (
        <div id="contact" className="relative min-h-screen text-white font-sans flex items-center overflow-hidden [clip-path:inset(0)]">
            
            {/* Background Graphic — animated AI network globe */}
            <div className="fixed top-0 left-0 w-full h-[100vh] z-0 overflow-hidden bg-[#050505]">
                <svg
                    viewBox="0 0 800 800"
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140vw] h-[140vw] md:w-[80vh] md:h-[80vh] opacity-40"
                    style={{ animation: 'spin-slow 60s linear infinite' }}
                >
                    <circle cx="400" cy="400" r="300" fill="none" stroke="#ccff00" strokeWidth="0.5" strokeDasharray="2 8" opacity="0.5" />
                    <circle cx="400" cy="400" r="230" fill="none" stroke="#ffffff" strokeWidth="0.5" strokeDasharray="1 6" opacity="0.3" />
                    <circle cx="400" cy="400" r="160" fill="none" stroke="#ccff00" strokeWidth="0.5" strokeDasharray="3 5" opacity="0.4" />
                    <ellipse cx="400" cy="400" rx="300" ry="90" fill="none" stroke="#ffffff" strokeWidth="0.5" opacity="0.2" />
                    <ellipse cx="400" cy="400" rx="300" ry="90" fill="none" stroke="#ccff00" strokeWidth="0.5" opacity="0.25" transform="rotate(60 400 400)" />
                    <ellipse cx="400" cy="400" rx="300" ry="90" fill="none" stroke="#ffffff" strokeWidth="0.5" opacity="0.15" transform="rotate(120 400 400)" />
                    <g fill="#ccff00">
                        <circle cx="400" cy="100" r="4" />
                        <circle cx="650" cy="250" r="3" />
                        <circle cx="700" cy="400" r="4" />
                        <circle cx="150" cy="550" r="3" />
                        <circle cx="250" cy="670" r="4" />
                        <circle cx="550" cy="620" r="3" />
                    </g>
                </svg>
                <style>{`
                    @keyframes spin-slow {
                        from { transform: translate(-50%, -50%) rotate(0deg); }
                        to { transform: translate(-50%, -50%) rotate(360deg); }
                    }
                `}</style>
            </div>
            
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/70 z-0 pointer-events-none"></div>

            <div className="w-full max-w-7xl mx-auto px-6 md:px-16 py-12 flex flex-col lg:flex-row gap-20 lg:gap-32 relative z-10">
                
                {/* Left Side: Contact Info */}
                <div className="w-full lg:w-5/12 flex flex-col justify-start">
                    <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-800 drop-shadow-2xl mb-16">
                        Get in touch
                    </h2>

                    <div className="flex flex-col gap-10">
                        {/* Email */}
                        <div className="hidden md:block">
                            <p className="text-gray-400 text-sm mb-2">Email:</p>
                            <p className="text-xl tracking-wide">{import.meta.env.VITE_CONTACT_EMAIL || 'tippanbhavani@gmail.com'}</p>
                        </div>

                        {/* Phone */}
                        <div className="hidden md:block">
                            <p className="text-gray-400 text-sm mb-2">Phone:</p>
                            <p className="text-xl tracking-wide">{import.meta.env.VITE_PHONE_NUMBER || '+91 93471 51681'}</p>
                        </div>



                        {/* Follow Us */}
                        <div className="mt-4 flex flex-col items-center md:items-start">
                            <p className="text-gray-400 text-sm mb-4">Find me online</p>
                            <div className="flex items-center justify-center md:justify-start gap-3">
                                <a href="https://github.com/tippanbhavani29" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                                    </svg>
                                </a>
                                <a href="https://www.linkedin.com/in/tippan-bhavani-lokesh-a2a1a734b" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                                        <rect width="4" height="12" x="2" y="9"/>
                                        <circle cx="4" cy="4" r="2"/>
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side: Contact Form */}
                <div className="w-full lg:w-7/12 flex flex-col lg:pt-4">
                    <form ref={formRef} className="flex flex-col gap-5 w-full" onSubmit={sendEmail}>
                        
                        {/* Name and Email Row */}
                        <div className="flex flex-col md:flex-row gap-4 w-full">
                            <div className="flex flex-col gap-1.5 w-full md:w-1/2">
                                <label className="text-xs text-gray-400 font-medium">Your Name</label>
                                <input 
                                    type="text" 
                                    name="name"
                                    placeholder="Your full name" 
                                    required
                                    className="w-full bg-[#111] text-white text-sm rounded-lg px-4 py-3 focus:outline-none focus:ring-1 focus:ring-white/30 transition-all placeholder:text-gray-600 border border-transparent"
                                />
                            </div>
                            <div className="flex flex-col gap-1.5 w-full md:w-1/2">
                                <label className="text-xs text-gray-400 font-medium">Email address</label>
                                <input 
                                    type="email" 
                                    name="email"
                                    placeholder="Your email address" 
                                    required
                                    className="w-full bg-[#111] text-white text-sm rounded-lg px-4 py-3 focus:outline-none focus:ring-1 focus:ring-white/30 transition-all placeholder:text-gray-600 border border-transparent"
                                />
                            </div>
                        </div>

                        {/* Phone and Subject Row */}
                        <div className="flex flex-col md:flex-row gap-4 w-full">
                            <div className="flex flex-col gap-1.5 w-full md:w-1/2">
                                <label className="text-xs text-gray-400 font-medium">Phone</label>
                                <input 
                                    type="tel" 
                                    name="phone"
                                    placeholder="Your phone number" 
                                    className="w-full bg-[#111] text-white text-sm rounded-lg px-4 py-3 focus:outline-none focus:ring-1 focus:ring-white/30 transition-all placeholder:text-gray-600 border border-transparent"
                                />
                            </div>
                            <div className="flex flex-col gap-1.5 w-full md:w-1/2">
                                <label className="text-xs text-gray-400 font-medium">Subject</label>
                                <input 
                                    type="text" 
                                    name="subject"
                                    placeholder="Subject" 
                                    className="w-full bg-[#111] text-white text-sm rounded-lg px-4 py-3 focus:outline-none focus:ring-1 focus:ring-white/30 transition-all placeholder:text-gray-600 border border-transparent"
                                />
                            </div>
                        </div>

                        {/* Message */}
                        <div className="flex flex-col gap-1.5 w-full">
                            <label className="text-xs text-gray-400 font-medium">Message</label>
                            <textarea 
                                name="message"
                                placeholder="Write something...." 
                                rows="5"
                                required
                                className="w-full bg-[#111] text-white text-sm rounded-lg px-4 py-3 focus:outline-none focus:ring-1 focus:ring-white/30 transition-all placeholder:text-gray-600 border border-transparent resize-none"
                            ></textarea>
                        </div>

                        {/* Status Message */}
                        {statusMessage.text && (
                            <div className={`text-sm px-4 py-3 rounded-lg border ${statusMessage.type === 'success' ? 'bg-green-500/10 border-green-500/50 text-green-400' : 'bg-red-500/10 border-red-500/50 text-red-400'}`}>
                                {statusMessage.text}
                            </div>
                        )}

                        {/* Submit Button */}
                        <button 
                            type="submit" 
                            disabled={isSubmitting}
                            className="w-full bg-white text-black text-sm font-semibold rounded-lg py-3 hover:bg-gray-200 transition-colors mt-2 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {isSubmitting ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Sending...
                                </>
                            ) : (
                                'Send Message'
                            )}
                        </button>

                    </form>
                </div>

            </div>
        </div>
    );
};

export default ContactSection;
