import React, { useState, useRef, useEffect } from 'react';
import Robot from './Robot';
import ParticleBackground from './ParticleBackground';
import { Menu, X, Github, Linkedin, Mail, MapPin, Phone, ChevronLeft, ChevronRight, Send, Code, Database, Terminal, Cpu, Globe, Layers, Sparkles } from 'lucide-react';

export default function Portfolio() {
    const [activeSection, setActiveSection] = useState('home');
    const [chatMessages, setChatMessages] = useState([]);
    const [userInput, setUserInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [currentProjectIndex, setCurrentProjectIndex] = useState(0);
    const [selectedProject, setSelectedProject] = useState(null);
    const [selectedImage, setSelectedImage] = useState(null);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const chatEndRef = useRef(null);

    // Scroll Animation Hook
    const useIntersectionObserver = (options = {}) => {
        const elementRef = useRef(null);
        const [isVisible, setIsVisible] = useState(false);

        useEffect(() => {
            const observer = new IntersectionObserver(([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            }, { threshold: 0.1, ...options });

            if (elementRef.current) observer.observe(elementRef.current);

            return () => observer.disconnect();
        }, []);

        return [elementRef, isVisible];
    };

    const ScrollReveal = ({ children, className = '' }) => {
        const [ref, isVisible] = useIntersectionObserver();
        return (
            <div ref={ref} className={`transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} ${className}`}>
                {children}
            </div>
        );
    };

    const projects = [
        {
            id: 1,
            type: "WebApp",
            title: "E-commerce Platform",
            shortDesc: "A full-stack e-commerce solution with payment integration.",
            description: "A comprehensive e-commerce solution built for scalability and performance. This platform features a custom-built cart system, secure user authentication via JWT, and seamless payment processing with Stripe. The admin dashboard provides real-time sales analytics and inventory management.",
            tech: ["HTML", "CSS", "JavaScript", "Django", "MySQL"],
            github: "https://github.com/Louai-ben-amira/ecomerce-django",
            image: "/media/ecom.PNG",
            gallery: [
                "/media/ecom.PNG",
                "/media/ecom2.PNG"
            ],
            features: ["Real-time Inventory Management", "Payment Gateway", "Admin Dashboard", "User Reviews"]
        },
        {
            id: 2,
            type: "WebApp",
            title: "Food Delivery Platform",
            shortDesc: "A full-stack food delivery platform with real-time updates.",
            description: "A full-stack food delivery platform designed for remote teams. It leverages Firebase Realtime Database to ensure instant updates across all connected clients. Users can create boards, drag-and-drop tasks, and chat with team members within specific cards.",
            tech: ["HTML", "JavaScript", "Tailwind CSS", "Django", "MySQL"],
            github: "https://github.com/Louai-ben-amira/Food-App-with-Django",
            image: "/media/Food.png",
            gallery: [
                "/media/Food.png",
                "/media/Food2.png"
            ],
            features: ["Real-time Order Tracking", "Real-time Delivery Tracking", "Real-time Chat", "File Attachments"]
        },
        {
            id: 3,
            type: "WebApp",
            title: "TuniMarket - Digital Marketplace Platform",
            shortDesc: "TuniMarket is a fully-featured e-commerce platform specifically designed for the instant delivery of digital products in Tunisia.",
            description: "TuniMarket is a fully-featured e-commerce platform specifically designed for the instant delivery of digital products in Tunisia. Built with modern technologies, it bridges the gap between digital merchants and Tunisian consumers by offering seamless local payment integration and an optimized guest checkout experience.",
            tech: ["React", "TypeScript", "Tailwind CSS", "Django", "PostgreSQL", "Stripe"],
            github: "https://github.com/Louai-ben-amira/TuniMarket",
            image: "/media/home.png",
            gallery: [
                "/media/home.png",
                "/media/product.png",
                "/media/detail product.png",
                "/media/dashboard.png",
                "/media/checkout.png",
                "/media/track order.png",
            ],
            features: ["Marketplace", "Real-time Order Tracking", "Payment Gateway", "Admin Dashboard", "User Reviews"]
        },
        {
            id: 4,
            type: "WebApp",
            title: "Inventory Management System",
            shortDesc: "Track inventory and sales.",
            description: "A comprehensive inventory management system designed to streamline stock tracking and sales operations. This platform provides real-time inventory updates, automated reordering alerts, and detailed sales analytics. It features a user-friendly interface for easy product management and order processing.",
            tech: ["Angular", "Spring Boot", "MySQL"],
            github: "https://github.com/Louai-ben-amira/Inventory-Management-System",
            image: "/media/Systm.png",
            gallery: [
                "/media/Systm.png",
                "/media/systm2.png",
                "/media/systm3.png",
                "/media/systm4.png"

            ],
            features: ["Activity Tracking", "Inventory Database", "Sales Analytics", "Order Processing"]
        }
    ];

    const skills = [
        { category: "Frontend", items: ["React", "Angular", "JavaScript", "TypeScript", "HTML/CSS", "Tailwind CSS"] },
        { category: "Backend", items: ["Node.js", "Python", "Django", "Express", "PostgreSQL", "MySQL"] },
        { category: "Tools", items: ["Git/GitHub", "Docker", "AWS", "Firebase", "REST APIs", "GraphQL"] }
    ];

    const testimonials = [
        {
            name: "Sarah Jenkins",
            role: "Project Manager at TechFlow",
            content: "Louai is an exceptional developer who brings both technical expertise and creative problem-solving to the table. Highly recommended!",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80"
        },
        {
            name: "Michael Chen",
            role: "Junior Dev",
            content: "One of the most dedicated interns I've worked with. His code is clean, efficient, and he learns incredibly fast.",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80"
        }
    ];

    const portfolioData = {
        name: "Louai Ben Amira",
        location: "Tunisia",
        email: "louaibenaamira@gmail.com",
        phone: "+216 24 127 103",
        github: "https://github.com/Louai-ben-amira",
        linkedin: "https://www.linkedin.com/in/louai-ben-amira-493249306/",
        bio: "I'm a Full Stack Web Developer with hands-on experience building scalable, responsive web applications. I build modern, responsive, and scalable applications from front-end to back-end. Always eager to learn and take on new challenges, I aim to contribute my creativity and technical expertise to innovative projects and dynamic teams.",
        techStack: ["React", "Angular", "Spring Boot", "Django", "JavaScript", "TypeScript", "MongoDB"]
    };

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [chatMessages]);

    const getBotResponse = (userMessage) => {
        const message = userMessage.toLowerCase();

        // Projects
        if (message.includes('project')) {
            return `I have ${projects.length} projects in my portfolio:\n\n${projects.map((p, i) => `${i + 1}. ${p.title} - ${p.description}`).join('\n\n')}\n\nWould you like to know more about any specific project?`;
        }

        // Skills
        if (message.includes('skill') || message.includes('technology') || message.includes('tech stack')) {
            return `Here are my main skills:\n\n**Frontend**: ${skills[0].items.join(', ')}\n\n**Backend**: ${skills[1].items.join(', ')}\n\n**Tools**: ${skills[2].items.join(', ')}\n\nI'm always learning new technologies to stay current!`;
        }

        // Contact
        if (message.includes('contact') || message.includes('email') || message.includes('reach')) {
            return `You can reach me at:\n📧 Email: ${portfolioData.email}\n📱 Phone: ${portfolioData.phone}\n📍 Location: ${portfolioData.location}\n\nI'm also on GitHub and LinkedIn. Feel free to connect!`;
        }

        // About/Bio
        if (message.includes('about') || message.includes('who are you') || message.includes('tell me about yourself')) {
            return `${portfolioData.bio}\n\nI'm based in ${portfolioData.location} and specialize in full-stack development with technologies like ${portfolioData.techStack.slice(0, 3).join(', ')}, and more!`;
        }

        // Experience
        if (message.includes('experience') || message.includes('work')) {
            return `I'm currently an intern specializing in Full Stack Web Development. I have hands-on experience building scalable web applications using modern technologies. I value continuous learning and collaboration, which I believe are essential for fostering innovation and creativity.`;
        }


        // Specific technologies
        if (message.includes('react')) {
            return `Yes! I'm proficient in React. I use it to build modern, interactive user interfaces with hooks, context API, and state management. Most of my recent projects use React for the frontend.`;
        }

        if (message.includes('node') || message.includes('backend')) {
            return `I work with Node.js and Express for backend development. I've built RESTful APIs, handled authentication, worked with databases like MongoDB and PostgreSQL, and deployed applications to cloud platforms.`;
        }

        // Navigation help
        if (message.includes('navigate') || message.includes('show me') || message.includes('go to')) {
            if (message.includes('project')) {
                setActiveSection('projects');
                return `Taking you to my projects section! You'll see some of my best work there.`;
            }
            if (message.includes('skill')) {
                setActiveSection('skills');
                return `Taking you to my skills section! Here you can see all the technologies I work with.`;
            }
            if (message.includes('contact')) {
                setActiveSection('contact');
                return `Taking you to my contact section! You'll find all my contact information there.`;
            }
            if (message.includes('about') || message.includes('me')) {
                setActiveSection('me');
                return `Taking you to the about section! Learn more about my background and experience.`;
            }
        }

        // Hiring/Availability
        if (message.includes('hire') || message.includes('available') || message.includes('looking for work')) {
            setActiveSection('contact');
            return `I'm absolutely interested! I've taken the liberty of navigating you to my contact page. You can email me at ${portfolioData.email} or reach out on LinkedIn!`;
        }

        // Greetings
        if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
            return `Hello! 👋 I'm a Full Stack Web Developer. I can tell you about my projects, skills, experience, or how to contact me. What would you like to know?`;
        }

        // Thank you
        if (message.includes('thank')) {
            return `You're welcome! Feel free to ask me anything else about my work or experience. I'm here to help!`;
        }

        // Default response
        return `I can help you learn more about:\n• My projects and work experience\n• Technical skills and tech stack\n• How to contact me\n• My background and education\n• Resume and qualifications\n\nWhat would you like to know?`;
    };

    const handleSendMessage = async () => {
        if (!userInput.trim()) return;

        const userMessage = { role: 'user', content: userInput };
        setChatMessages(prev => [...prev, userMessage]);
        setUserInput('');
        setIsTyping(true);

        // Simulate typing delay
        setTimeout(() => {
            const botResponse = getBotResponse(userInput);
            const botMessage = { role: 'bot', content: botResponse };
            setChatMessages(prev => [...prev, botMessage]);
            setIsTyping(false);
        }, 800);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSendMessage();
        }
    };

    const nextProject = () => {
        setCurrentProjectIndex((prev) => (prev + 1) % projects.length);
    };

    const prevProject = () => {
        setCurrentProjectIndex((prev) => (prev - 1 + projects.length) % projects.length);
    };

    const NavButton = ({ section, icon, label }) => (
        <button
            onClick={() => {
                setActiveSection(section);
                setMobileMenuOpen(false);
            }}
            className={`flex flex-col items-center gap-1 sm:gap-2 px-3 sm:px-6 py-3 sm:py-4 rounded-xl sm:rounded-2xl transition-all text-center group ${activeSection === section
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                : 'glass-button text-gray-400 hover:text-white'
                }`}
        >
            <span className="transform group-hover:scale-110 transition-transform duration-200">{icon}</span>
            <span className="text-xs sm:text-sm font-medium">{label}</span>
        </button>
    );

    return (
        <div className="min-h-screen bg-animated text-white selection:bg-blue-500 selection:text-white overflow-x-hidden relative">
            <ParticleBackground />

            {/* Main Content */}
            <div className="max-w-5xl mx-auto px-3 sm:px-4 py-6 sm:py-12 relative z-10">
                {/* Home Section */}
                {activeSection === 'home' && (
                    <div className="text-center space-y-4 sm:space-y-8 animate-fade-in">
                        <div className="inline-block relative z-0">
                            {/* Glow effect behind robot */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-blue-500/20 rounded-full blur-[100px] -z-10"></div>

                            <div className="w-full h-64 sm:h-96 mx-auto mb-4 sm:mb-8 relative z-10">
                                <Robot />
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 px-4 pb-2">
                                Full Stack Developer
                            </h1>
                            <button
                                onClick={() => setActiveSection('contact')}
                                className="mt-6 px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-bold shadow-lg shadow-blue-500/30 transition-all hover:scale-105"
                            >
                                Hire Me 🚀
                            </button>
                        </div>

                        {/* Chat Interface */}
                        <div className="max-w-2xl mx-auto mt-8 sm:mt-12">
                            {/* Chat Messages */}
                            {chatMessages.length > 0 && (
                                <div className="mb-4 glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-2xl max-h-64 sm:max-h-96 overflow-y-auto custom-scrollbar">
                                    {chatMessages.map((msg, idx) => (
                                        <div
                                            key={idx}
                                            className={`mb-3 sm:mb-4 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}
                                        >
                                            <div
                                                className={`inline-block px-4 py-3 rounded-2xl max-w-[85%] sm:max-w-md whitespace-pre-line text-sm sm:text-base ${msg.role === 'user'
                                                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                                                    : 'bg-white/10 text-gray-100 border border-white/5'
                                                    }`}
                                            >
                                                {msg.content}
                                            </div>
                                        </div>
                                    ))}
                                    {isTyping && (
                                        <div className="text-left mb-4">
                                            <div className="inline-block px-4 py-3 rounded-2xl bg-white/10 border border-white/5">
                                                <div className="flex gap-1.5">
                                                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                                                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                    <div ref={chatEndRef} />
                                </div>
                            )}

                            {/* Chat Input */}
                            <div className="relative group">
                                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 blur"></div>
                                <div className="relative flex items-center bg-gray-900 rounded-full">
                                    <input
                                        type="text"
                                        value={userInput}
                                        onChange={(e) => setUserInput(e.target.value)}
                                        onKeyPress={handleKeyPress}
                                        placeholder="Ask me anything..."
                                        className="w-full px-6 py-4 pr-14 bg-transparent text-white placeholder-gray-400 focus:outline-none text-base sm:text-lg rounded-full"
                                    />
                                    <button
                                        onClick={handleSendMessage}
                                        className="absolute right-2 p-2 bg-blue-600 text-white rounded-full hover:bg-blue-500 transition-all shadow-lg hover:shadow-blue-500/50"
                                    >
                                        <Send size={20} />
                                    </button>
                                </div>
                            </div>

                            {chatMessages.length === 0 && (
                                <div className="mt-4 text-sm text-gray-500 px-4 font-medium tracking-wide">
                                    Try: "Tell me about your projects" or "What are your skills?"
                                </div>
                            )}
                        </div>

                        <div className="grid grid-cols-3 sm:flex sm:flex-wrap justify-center gap-3 sm:gap-4 pt-8 sm:pt-12 px-2">
                            <NavButton section="me" icon={<span className="text-xl sm:text-2xl">😊</span>} label="Me" />
                            <NavButton section="projects" icon={<span className="text-xl sm:text-2xl">💼</span>} label="Projects" />
                            <NavButton section="skills" icon={<span className="text-xl sm:text-2xl">⚡</span>} label="Skills" />
                            <NavButton section="contact" icon={<span className="text-xl sm:text-2xl">📧</span>} label="Contact" />
                        </div>
                    </div>
                )}

                {/* Me Section */}
                {activeSection === 'me' && (
                    <div className="max-w-4xl mx-auto animate-fade-in">
                        <button
                            onClick={() => setActiveSection('home')}
                            className="mb-8 text-gray-400 hover:text-white flex items-center gap-2 text-sm sm:text-base transition-colors group"
                        >
                            <ChevronLeft className="group-hover:-translate-x-1 transition-transform" /> Back to Home
                        </button>

                        <div className="glass-card rounded-3xl p-6 sm:p-10 shadow-2xl">
                            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 mb-8">
                                <div className="w-32 h-32 md:w-40 md:h-40 relative">
                                    <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-full blur-lg opacity-50"></div>
                                    <div className="relative w-full h-full bg-gray-800 rounded-full flex items-center justify-center border-4 border-gray-700 overflow-hidden">
                                        <img src="/media/prof.jpeg" alt="Profile" className="w-full h-full object-cover" />
                                    </div>
                                </div>

                                <div className="flex-1 text-center md:text-left">
                                    <h2 className="text-3xl md:text-5xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">{portfolioData.name}</h2>
                                    <p className="text-blue-400 mb-4 font-medium tracking-wide">{portfolioData.location}</p>
                                    <p className="text-gray-300 leading-relaxed text-lg">
                                        {portfolioData.bio}
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-8">
                                {portfolioData.techStack.map(tech => (
                                    <span key={tech} className="px-4 py-2 bg-white/5 border border-white/10 text-gray-200 rounded-full text-sm font-medium hover:bg-white/10 transition-colors cursor-default">
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <div className="border-t border-white/10 pt-6">
                                <p className="text-gray-400 leading-relaxed">
                                    I'm an intern specializing in Full Stack Web Development at TechCorp, based in San Francisco.
                                    I value continuous learning and collaboration, which I believe are essential for fostering innovation
                                    and creativity. I have a strong technical background in both frontend and backend development.
                                </p>
                            </div>
                        </div>

                        {/* Testimonials */}
                        <div className="max-w-6xl mx-auto mt-20">
                            <h2 className="text-3xl font-bold mb-8 text-center text-white">What People Say</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {testimonials.map((t, i) => (
                                    <ScrollReveal key={i}>
                                        <div className="glass-card p-6 rounded-2xl bg-white/5 border border-white/5 flex gap-4 items-start hover:bg-white/10 transition-colors">
                                            <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                                            <div>
                                                <p className="text-gray-300 italic mb-4">"{t.content}"</p>
                                                <h4 className="font-bold text-white">{t.name}</h4>
                                                <p className="text-sm text-blue-400">{t.role}</p>
                                            </div>
                                        </div>
                                    </ScrollReveal>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Projects Section */}
                {activeSection === 'projects' && (
                    <div className="max-w-6xl mx-auto animate-fade-in">
                        <button
                            onClick={() => setActiveSection('home')}
                            className="mb-8 text-gray-400 hover:text-white flex items-center gap-2 text-sm sm:text-base transition-colors group"
                        >
                            <ChevronLeft className="group-hover:-translate-x-1 transition-transform" /> Back to Home
                        </button>

                        <h2 className="text-3xl md:text-5xl font-bold mb-8 md:mb-12 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">Featured Projects</h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                            {projects.map((project, idx) => (
                                <ScrollReveal key={project.id} className={`delay-${idx * 100}`}>
                                    <div
                                        onClick={() => setSelectedProject(project)}
                                        className="glass-card rounded-3xl overflow-hidden hover:transform hover:scale-[1.02] transition-all duration-300 group cursor-pointer flex flex-col h-full"
                                    >
                                        <div className="h-48 overflow-hidden relative">
                                            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent z-10 opacity-60"></div>
                                            <img
                                                src={project.image}
                                                alt={project.title}
                                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                            />
                                            <span className="absolute bottom-4 left-4 z-20 px-3 py-1 bg-blue-500/80 backdrop-blur-sm text-white text-xs font-bold rounded-full uppercase tracking-wider">
                                                {project.type}
                                            </span>
                                        </div>

                                        <div className="p-6 flex-1 flex flex-col">
                                            <div className="flex gap-2 mb-4">
                                                <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                                                <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                                                <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                                            </div>

                                            <h3 className="text-xl md:text-2xl font-bold mb-3 text-white group-hover:text-blue-400 transition-colors">
                                                {project.title}
                                            </h3>
                                            <p className="text-gray-400 mb-6 text-sm leading-relaxed flex-1">
                                                {project.shortDesc}
                                            </p>

                                            <div className="flex flex-wrap gap-2 mt-auto">
                                                {project.tech.slice(0, 3).map(tech => (
                                                    <span key={tech} className="px-2 py-1 bg-white/5 border border-white/10 text-gray-300 rounded-md text-xs font-mono">
                                                        {tech}
                                                    </span>
                                                ))}
                                                {project.tech.length > 3 && (
                                                    <span className="px-2 py-1 text-gray-400 text-xs font-mono">+{project.tech.length - 3}</span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </ScrollReveal>
                            ))}
                        </div>
                    </div>
                )}

                {/* Skills Section */}
                {activeSection === 'skills' && (
                    <div className="max-w-6xl mx-auto animate-fade-in">
                        <button
                            onClick={() => setActiveSection('home')}
                            className="mb-8 text-gray-400 hover:text-white flex items-center gap-2 text-sm sm:text-base transition-colors group"
                        >
                            <ChevronLeft className="group-hover:-translate-x-1 transition-transform" /> Back to Home
                        </button>

                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-green-400 inline-block">
                                Technical Arsenal
                            </h2>
                            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                                My weapons of choice for building digital experiences.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {/* Frontend */}
                            <div className="glass-card rounded-3xl p-8 hover:transform hover:-translate-y-2 transition-all duration-300 border-t-4 border-t-blue-500 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-blue-500/20 transition-colors"></div>

                                <div className="flex items-center gap-4 mb-8 relative z-10">
                                    <div className="p-3 bg-blue-500/20 text-blue-400 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                                        <Code size={32} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white">Frontend</h3>
                                </div>

                                <div className="space-y-4 relative z-10">
                                    <div className="flex flex-wrap gap-3">
                                        {skills[0].items.map((skill) => (
                                            <span key={skill} className="px-4 py-2 bg-white/5 border border-white/10 text-gray-300 rounded-xl text-sm font-medium hover:bg-blue-500/20 hover:border-blue-500/50 hover:text-blue-200 transition-all cursor-default transform hover:scale-105">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Backend */}
                            <div className="glass-card rounded-3xl p-8 hover:transform hover:-translate-y-2 transition-all duration-300 border-t-4 border-t-purple-500 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-purple-500/20 transition-colors"></div>

                                <div className="flex items-center gap-4 mb-8 relative z-10">
                                    <div className="p-3 bg-purple-500/20 text-purple-400 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                                        <Database size={32} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white">Backend</h3>
                                </div>

                                <div className="space-y-4 relative z-10">
                                    <div className="flex flex-wrap gap-3">
                                        {skills[1].items.map((skill) => (
                                            <span key={skill} className="px-4 py-2 bg-white/5 border border-white/10 text-gray-300 rounded-xl text-sm font-medium hover:bg-purple-500/20 hover:border-purple-500/50 hover:text-purple-200 transition-all cursor-default transform hover:scale-105">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Tools */}
                            <div className="glass-card rounded-3xl p-8 hover:transform hover:-translate-y-2 transition-all duration-300 border-t-4 border-t-green-500 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-green-500/20 transition-colors"></div>

                                <div className="flex items-center gap-4 mb-8 relative z-10">
                                    <div className="p-3 bg-green-500/20 text-green-400 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                                        <Terminal size={32} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white">Tools & DevOps</h3>
                                </div>

                                <div className="space-y-4 relative z-10">
                                    <div className="flex flex-wrap gap-3">
                                        {skills[2].items.map((skill) => (
                                            <span key={skill} className="px-4 py-2 bg-white/5 border border-white/10 text-gray-300 rounded-xl text-sm font-medium hover:bg-green-500/20 hover:border-green-500/50 hover:text-green-200 transition-all cursor-default transform hover:scale-105">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Extra Visual Decor */}
                        <div className="mt-16 text-center">
                            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-gray-400">
                                <Sparkles size={20} className="text-yellow-400" />
                                <span>Constantly expanding my stack</span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Contact Section */}
                {activeSection === 'contact' && (
                    <div className="max-w-4xl mx-auto animate-fade-in">
                        <button
                            onClick={() => setActiveSection('home')}
                            className="mb-8 text-gray-400 hover:text-white flex items-center gap-2 text-sm sm:text-base transition-colors group"
                        >
                            <ChevronLeft className="group-hover:-translate-x-1 transition-transform" /> Back to Home
                        </button>

                        <div className="text-center mb-12">
                            <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 inline-block">
                                Let's Connect
                            </h2>
                            <p className="text-gray-400 text-lg max-w-xl mx-auto">
                                Have a project in mind or just want to chat? I'm always open to discussing new ideas and opportunities.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                            {/* Contact Info Card */}
                            <div className="glass-card rounded-3xl p-8 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-blue-500/20 transition-colors"></div>

                                <div className="space-y-8 relative z-10">
                                    <h3 className="text-2xl font-bold text-white mb-6">Contact Details</h3>

                                    <a href={`mailto:${portfolioData.email}`} className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors group/link">
                                        <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-blue-400 group-hover/link:bg-blue-500/20 transition-colors">
                                            <Mail size={24} />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500 font-medium">Email</p>
                                            <p className="text-lg">{portfolioData.email}</p>
                                        </div>
                                    </a>

                                    <div className="flex items-center gap-4 text-gray-300">
                                        <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-purple-400">
                                            <Phone size={24} />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500 font-medium">Phone</p>
                                            <p className="text-lg">{portfolioData.phone}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4 text-gray-300">
                                        <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-green-400">
                                            <MapPin size={24} />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500 font-medium">Location</p>
                                            <p className="text-lg">{portfolioData.location}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Social Links Card */}
                            <div className="glass-card rounded-3xl p-8 relative overflow-hidden group flex flex-col justify-center">
                                <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2 group-hover:bg-purple-500/20 transition-colors"></div>

                                <h3 className="text-2xl font-bold text-white mb-8 relative z-10">Social Profiles</h3>

                                <div className="space-y-4 relative z-10">
                                    <a
                                        href={portfolioData.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-between p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 transition-all group/social"
                                    >
                                        <div className="flex items-center gap-4">
                                            <Github size={24} className="text-gray-400 group-hover/social:text-white transition-colors" />
                                            <span className="font-medium text-gray-300 group-hover/social:text-white">GitHub</span>
                                        </div>
                                        <ChevronRight size={20} className="text-gray-600 group-hover/social:text-gray-400" />
                                    </a>

                                    <a
                                        href={portfolioData.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-between p-4 rounded-2xl bg-[#0077b5]/10 hover:bg-[#0077b5]/20 border border-[#0077b5]/20 hover:border-[#0077b5]/30 transition-all group/social"
                                    >
                                        <div className="flex items-center gap-4">
                                            <Linkedin size={24} className="text-[#0077b5] group-hover/social:text-[#00a0dc] transition-colors" />
                                            <span className="font-medium text-[#0077b5] group-hover/social:text-[#00a0dc]">LinkedIn</span>
                                        </div>
                                        <ChevronRight size={20} className="text-[#0077b5]/50 group-hover/social:text-[#0077b5]" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                {/* Resume Section */}
                {activeSection === 'resume' && (
                    <div className="max-w-4xl mx-auto animate-fade-in">
                        <button
                            onClick={() => setActiveSection('home')}
                            className="mb-8 text-gray-400 hover:text-white flex items-center gap-2 text-sm sm:text-base transition-colors group"
                        >
                            <ChevronLeft className="group-hover:-translate-x-1 transition-transform" /> Back to Home
                        </button>

                        <div className="glass-card rounded-3xl p-10 sm:p-20 shadow-2xl text-center relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>

                            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">Unlock My Potential</h2>
                            <p className="text-gray-400 mb-10 text-lg max-w-2xl mx-auto leading-relaxed">
                                Get a comprehensive overview of my experience, education, and technical expertise.
                                Ready to collaborate?
                            </p>

                            <button className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-blue-600 font-lg rounded-full hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30 ring-offset-2 focus:outline-none focus:ring-2">
                                <span className="mr-2 text-xl">📄</span> Download Resume (PDF)
                                <div className="absolute inset-0 rounded-full ring-2 ring-white/20 group-hover:ring-white/40 transition-all"></div>
                            </button>
                        </div>
                    </div>
                )}
                {/* Project Detail Modal */}
                {selectedProject && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
                        <div
                            className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity"
                            onClick={() => setSelectedProject(null)}
                        ></div>

                        <div className="relative w-full max-w-5xl max-h-[90vh] bg-[#0f172a] rounded-3xl shadow-2xl overflow-hidden border border-white/10 animate-fade-in flex flex-col">

                            <button
                                onClick={() => setSelectedProject(null)}
                                className="absolute top-4 right-4 z-50 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full transition-colors backdrop-blur-sm"
                            >
                                <X size={24} />
                            </button>

                            <div className="overflow-y-auto custom-scrollbar flex-1">
                                {/* Modal Header Image - Now part of scrollable area */}
                                <div className="relative h-56 sm:h-72 w-full">
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent z-10"></div>
                                    <img
                                        src={selectedProject.image}
                                        alt={selectedProject.title}
                                        className="w-full h-full object-cover"
                                    />

                                    <div className="absolute bottom-6 left-6 sm:left-10 z-20">
                                        <span className="px-3 py-1 bg-blue-500 text-white text-xs font-bold rounded-full uppercase tracking-wider mb-3 inline-block shadow-lg">
                                            {selectedProject.type}
                                        </span>
                                        <h2 className="text-3xl sm:text-5xl font-bold text-white drop-shadow-lg">{selectedProject.title}</h2>
                                    </div>
                                </div>

                                {/* Modal Content */}
                                <div className="p-6 sm:p-10">
                                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12">
                                        {/* Left Column: Description */}
                                        <div className="lg:col-span-2 space-y-8">
                                            <div>
                                                <h3 className="text-xl font-bold text-blue-400 mb-4 flex items-center gap-2">
                                                    <span className="w-2 h-8 bg-blue-500 rounded-full"></span>
                                                    Overview
                                                </h3>
                                                <p className="text-gray-300 leading-relaxed text-lg">
                                                    {selectedProject.description}
                                                </p>
                                            </div>

                                            <div>
                                                <h3 className="text-xl font-bold text-purple-400 mb-4 flex items-center gap-2">
                                                    <span className="w-2 h-8 bg-purple-500 rounded-full"></span>
                                                    Gallery
                                                </h3>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                    {selectedProject.gallery.map((img, idx) => (
                                                        <div
                                                            key={idx}
                                                            className="rounded-xl overflow-hidden shadow-lg border border-white/5 group cursor-pointer"
                                                            onClick={() => setSelectedImage(img)}
                                                        >
                                                            <img
                                                                src={img}
                                                                alt={`Gallery ${idx}`}
                                                                className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-500"
                                                            />
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Right Column: Key Features & Tech */}
                                        <div className="space-y-8">
                                            <div className="glass-card p-6 rounded-2xl bg-white/5">
                                                <h3 className="text-lg font-bold text-white mb-4">Key Features</h3>
                                                <ul className="space-y-3">
                                                    {selectedProject.features.map((feature, idx) => (
                                                        <li key={idx} className="flex items-start gap-3 text-gray-300 text-sm">
                                                            <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 shrink-0"></div>
                                                            {feature}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            <div className="glass-card p-6 rounded-2xl bg-white/5">
                                                <h3 className="text-lg font-bold text-white mb-4">Technology Stack</h3>
                                                <div className="flex flex-wrap gap-2">
                                                    {selectedProject.tech.map(tech => (
                                                        <span key={tech} className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-300 rounded-lg text-sm font-medium">
                                                            {tech}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="flex flex-col gap-3">
                                                <a
                                                    href={selectedProject.github}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="w-full py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-medium transition-colors border border-white/10 flex items-center justify-center gap-2"
                                                >
                                                    <Github size={20} /> View Source
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Image Lightbox */}
                {selectedImage && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in" onClick={() => setSelectedImage(null)}>
                        <button
                            onClick={() => setSelectedImage(null)}
                            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors p-2 rounded-full bg-white/10"
                        >
                            <X size={32} />
                        </button>
                        <img
                            src={selectedImage}
                            alt="Full screen view"
                            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        />
                    </div>
                )}
            </div>
        </div>
    );
}