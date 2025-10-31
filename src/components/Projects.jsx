const Projects = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution with real-time inventory management, payment processing, and admin dashboard.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop",
      technologies: ["React", "Node.js", "MongoDB", "Stripe", "AWS"],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      title: "Task Management App",
      description: "Collaborative project management tool with real-time updates, file sharing, and team communication features.",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=500&h=300&fit=crop", 
      technologies: ["Vue.js", "Firebase", "Vuetify", "PWA"],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      title: "Weather Dashboard",
      description: "Beautiful weather application with location-based forecasts, interactive maps, and detailed analytics.",
      image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=500&h=300&fit=crop",
      technologies: ["React", "TypeScript", "Chart.js", "OpenWeather API"],
      liveUrl: "#", 
      githubUrl: "#"
    },
    {
      title: "Social Media Analytics",
      description: "Comprehensive analytics dashboard for social media performance tracking with AI-powered insights.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop",
      technologies: ["Next.js", "Python", "TensorFlow", "PostgreSQL"],
      liveUrl: "#",
      githubUrl: "#"
    }
  ]

  const personalProjects = [
    {
      title: "Banking Application",
      category: "Full Stack",
      icon: "🏦",
      description: "Secure banking application with user authentication, account management, and transaction APIs using Spring Boot and MySQL. Comprehensive REST API testing with Postman.",
      keyFeatures: [
        "User Authentication",
        "Account Management", 
        "Transaction APIs",
        "Security Implementation"
      ],
      technologies: ["Java", "Spring Boot", "MySQL", "REST APIs", "Postman", "SQL Workbench"]
    },
    {
      title: "AI Article Summarizer & Feedback Analyzer",
      category: "AI/ML",
      icon: "⚡",
      description: "Chrome extension that generates concise article summaries and sentiment-based feedback using OpenAI API, improving reading efficiency and decision-making.",
      keyFeatures: [
        "Article Summarization",
        "Sentiment Analysis",
        "Browser Integration", 
        "AI-Powered Insights"
      ],
      technologies: ["Chrome Extension", "OpenAI API", "JavaScript", "AI/ML", "Sentiment Analysis"]
    },
    {
      title: "Locate-a-Doctor Healthcare Search",
      category: "Healthcare ML",
      icon: "🏥",
      description: "Healthcare application that predicts and locates doctors based on patient symptoms and medical data using supervised learning techniques.",
      keyFeatures: [
        "Symptom Analysis",
        "Doctor Prediction",
        "Healthcare Matching",
        "ML-Powered Search"
      ],
      technologies: ["Python", "Machine Learning", "Supervised Learning", "Healthcare Data", "Predictive Analytics"]
    }
  ]

  const githubStats = [
    { label: "Enterprise Projects", value: "3" },
    { label: "Personal Projects", value: "7" },
    { label: "Technologies", value: "15+" },
    { label: "Years Experience", value: "3+" }
  ]

  return (
    <section id="projects" className="py-20 px-6 bg-black/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Featured Projects
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A showcase of my recent work and creative solutions
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {projects.map((project, index) => (
            <div key={index} className="animate-slide-up group" style={{animationDelay: `${index * 200}ms`}}>
              <div className="glass rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-300 hover:scale-105">
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                </div>
                
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-primary-400 transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-300 leading-relaxed mb-6">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, techIndex) => (
                      <span 
                        key={techIndex}
                        className="px-3 py-1 bg-secondary-500/20 text-secondary-300 rounded-full text-sm font-medium border border-secondary-500/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-4">
                    <a 
                      href={project.liveUrl}
                      className="flex-1 glass rounded-xl px-4 py-2 text-center hover:bg-primary-500/20 transition-all duration-300 text-sm font-semibold"
                    >
                      Live Demo
                    </a>
                    <a 
                      href={project.githubUrl}
                      className="flex-1 glass rounded-xl px-4 py-2 text-center hover:bg-secondary-500/20 transition-all duration-300 text-sm font-semibold"
                    >
                      View Code
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Personal Projects Section */}
        <div className="animate-slide-up">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Personal <span className="gradient-text">Projects</span>
            </h3>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto">
              Innovative personal projects showcasing expertise in AI/ML, full-stack development, and emerging technologies.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {personalProjects.map((project, index) => (
              <div key={index} className="animate-slide-up" style={{animationDelay: `${index * 200}ms`}}>
                <div className="glass rounded-2xl p-8 h-full hover:bg-white/10 transition-all duration-300">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-primary-500/20 rounded-xl flex items-center justify-center mr-4">
                      <span className="text-2xl">{project.icon}</span>
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white mb-1">
                        {project.title}
                      </h4>
                      <span className="text-primary-400 text-sm font-medium">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <p className="text-gray-300 leading-relaxed mb-6 text-sm">
                    {project.description}
                  </p>

                  <div className="mb-6">
                    <h5 className="text-white font-semibold mb-3 text-sm">Key Features:</h5>
                    <ul className="space-y-1">
                      {project.keyFeatures.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-gray-400 text-sm">
                          <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-6">
                    <h5 className="text-white font-semibold mb-3 text-sm">Technologies Used:</h5>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <span 
                          key={techIndex}
                          className="px-2 py-1 bg-white/5 text-gray-300 rounded text-xs font-medium border border-white/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button className="w-full glass rounded-xl px-4 py-2 text-center hover:bg-primary-500/20 transition-all duration-300 text-sm font-semibold flex items-center justify-center space-x-2">
                    <span>💻</span>
                    <span>Code</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* GitHub Activity Section */}
        <div className="mt-20 animate-slide-up">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-8">
              GitHub Activity
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {githubStats.map((stat, index) => (
              <div key={index} className="text-center animate-slide-up" style={{animationDelay: `${index * 100}ms`}}>
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-gray-400 mb-6">
              Interested in seeing more of my work?
            </p>
            <a 
              href="https://github.com/sushanthkodipyaka" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-primary-500 hover:bg-primary-600 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
            >
              <span>🐙</span>
              <span>View All Projects on GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects