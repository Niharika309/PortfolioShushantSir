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
              <div className="w-8 h-8 glass rounded-lg flex items-center justify-center hover:bg-primary-500/20 transition-all cursor-pointer">
                <span className="text-primary-400">💼</span>
              </div>
              <div className="w-8 h-8 glass rounded-lg flex items-center justify-center hover:bg-primary-500/20 transition-all cursor-pointer">
                <span className="text-primary-400">🐙</span>
              </div>
              <div className="w-8 h-8 glass rounded-lg flex items-center justify-center hover:bg-primary-500/20 transition-all cursor-pointer">
                <span className="text-primary-400">📧</span>
              </div>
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
                  Software development is not just about coding and debugging, it is about responsibility, customer obsession, leadership, continuous research, and building scalable systems. A great software developer doesn't simply write functional code, but embodies the art of engineering solutions that carry both the customer's vision and the company's mission forward. Passionate about building secure, scalable applications that solve real-world problems. Expert in Java, Spring Boot, Microservices, and cloud-native solutions across AWS, Azure, and GCP.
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