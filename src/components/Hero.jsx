import { useEffect, useRef } from 'react'
import Typed from 'typed.js'

const Hero = () => {
  const typedRef = useRef(null)

  const stats = [
    { label: "Years Experience", value: "3+" },
    { label: "Technologies Mastered", value: "15+" },
    { label: "Enterprise Projects", value: "3" },
    { label: "Certifications", value: "30+" }
  ]

  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: [
        "Software Engineer",
        "Full Stack Developer",
        "Java | Spring Boot | React | Angular",
        "System Design Enthusiast"
      ],
      typeSpeed: 70,
      backSpeed: 40,
      loop: true
    })

    return () => {
      typed.destroy()
    }
  }, [])

  return (
    <section className="min-h-screen relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-20 px-6 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-primary-400 text-xl font-bold">Sushanth.dev</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-white hover:text-primary-400 transition-colors">Home</a>
            <a href="#about" className="text-gray-400 hover:text-primary-400 transition-colors">About</a>
            <a href="#skills" className="text-gray-400 hover:text-primary-400 transition-colors">Skills</a>
            <a href="#projects" className="text-gray-400 hover:text-primary-400 transition-colors">Projects</a>
            <a href="#contact" className="text-gray-400 hover:text-primary-400 transition-colors">Contact</a>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-3">
              {/* GitHub */}
              <a href="https://github.com/sushanthkodipyaka" target="_blank" rel="noopener noreferrer" className="w-8 h-8 glass rounded-lg flex items-center justify-center hover:bg-primary-500/20 transition-all cursor-pointer">
                <svg className="w-5 h-5 text-gray-300 hover:text-primary-400 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a href="https://linkedin.com/in/sushanthkodipyaka" target="_blank" rel="noopener noreferrer" className="w-8 h-8 glass rounded-lg flex items-center justify-center hover:bg-primary-500/20 transition-all cursor-pointer">
                <svg className="w-5 h-5 text-gray-300 hover:text-primary-400 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>

              {/* Email */}
              <a href="mailto:sushanthkodipyaka@gmail.com" className="w-8 h-8 glass rounded-lg flex items-center justify-center hover:bg-primary-500/20 transition-all cursor-pointer">
                <svg className="w-5 h-5 text-gray-300 hover:text-primary-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
            </div>
            <button className="glass rounded-xl px-6 py-2 text-sm font-semibold hover:bg-primary-500/20 transition-all duration-300">
              Resume
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 px-6 flex flex-col" style={{ minHeight: 'calc(100vh - 120px)' }}>
        <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col justify-between">
          {/* Main Content Area */}
          <div className="flex-1 flex items-center">
            <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
              {/* Left Side - Content */}
              <div className="animate-fade-in">
                <p className="text-gray-400 text-lg mb-4">Hello, I'm</p>
                <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                  <span className="gradient-text glow-text">
                    Sushanth Kodipyaka
                  </span>
                </h1>

                <h2 className="text-2xl md:text-3xl text-gray-300 mb-8 font-medium">
                  <span ref={typedRef}></span>
                </h2>

                <p className="text-gray-400 leading-relaxed mb-8 max-w-lg">
                  Software development, for me, goes far beyond writing code — it’s about ownership, problem-solving, and delivering impact. I believe great engineers don’t just build systems; they craft reliable, scalable, and secure solutions that drive business growth. Passionate about creating enterprise-grade applications with clean architecture and strong foundations in Java, Spring Boot, Microservices, and modern front-end frameworks like React and Angular. Skilled in designing cloud-native systems across AWS and Azure, I’m committed to continuous learning, innovation, and engineering excellence.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="glass rounded-xl px-8 py-3 text-lg font-semibold hover:bg-primary-500/20 transition-all duration-300 hover:scale-105 animate-glow flex items-center justify-center space-x-2">
                    <span>📄</span>
                    <span>View My Work</span>
                  </button>
                  <button className="glass rounded-xl px-8 py-3 text-lg font-semibold hover:bg-secondary-500/20 transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2">
                    <span>📥</span>
                    <span>Download Resume</span>
                  </button>
                </div>
              </div>

              {/* Right Side - Profile Image */}
              <div className="animate-fade-in delay-300 flex justify-center lg:justify-end">
                <div className="relative">
                  {/* Profile Image Container */}
                  <div className="relative w-80 h-80 md:w-96 md:h-96">
                    {/* Circular border with gradient */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-500 via-secondary-500 to-primary-600 p-1 animate-glow">
                      <div className="w-full h-full rounded-full bg-slate-900 p-2">
                        <div className="w-full h-full rounded-full overflow-hidden">
                          <img
                            src="/ShushantSirImage.jpeg"
                            alt="Sushanth Kodipyaka"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Floating decorative elements */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 glass rounded-xl flex items-center justify-center animate-bounce">
                    <span className="text-primary-400">💻</span>
                  </div>
                  <div className="absolute -bottom-4 -left-4 w-10 h-10 glass rounded-lg flex items-center justify-center animate-bounce delay-500">
                    <span className="text-secondary-400">⚡</span>
                  </div>
                  <div className="absolute top-1/4 -left-8 w-8 h-8 glass rounded-full flex items-center justify-center animate-bounce delay-1000">
                    <span className="text-primary-400">🚀</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Cards - Positioned at Bottom */}
          <div className="pb-8 pt-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="glass rounded-2xl p-6 text-center animate-slide-up" style={{ animationDelay: `${index * 200}ms` }}>
                  <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero