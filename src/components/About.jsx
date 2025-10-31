const About = () => {
  const coreValues = [
    {
      icon: "🎯",
      title: "Customer-Centric Engineering",
      description: "Building solutions that start with user needs and create real business impact."
    },
    {
      icon: "👥",
      title: "Technical Ownership",
      description: "Taking full responsibility from design to deployment with precision and accountability."
    },
    {
      icon: "📈",
      title: "Scalability & Reliability",
      description: "Designing cloud-native systems that perform, scale, and stay resilient under load."
    },
    {
      icon: "🔬",
      title: "Continuous Learning & Innovation",
      description: "Always evolving with new technologies to build smarter, future-ready solutions."
    }
  ]

  const expertiseAreas = [
    {
      title: "Java",
      subtitle: "Core Expertise"
    },
    {
      title: "Cloud",
      subtitle: "AWS, Azure, GCP"
    },
    {
      title: "Full Stack",
      subtitle: "End to End"
    },
    {
      title: "Microservices",
      subtitle: "Architecture"
    }
  ]








  return (
    <section id="about" className="py-20 px-6 bg-black/20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
            More than just code and debugging - it's about responsibility, innovation, and making a real difference.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start mb-16">
          {/* Left Side - Story + Expertise Areas */}
          <div className="animate-slide-up">
            {/* Story Text */}
            <div className="mb-8">
              <p className="text-gray-300 leading-relaxed mb-6">
                I discovered my passion for software engineering through the art of building systems
                that truly make an impact. What began with curiosity about
                how technology drives business processes soon grew into a mission
                to design solutions that are scalable, reliable, and meaningful.
              </p>
              <p className="text-gray-300 leading-relaxed mb-6">
                Over the past 4+ years, I’ve specialized in Java Full Stack development — mastering Spring Boot,
                Angular, and React to create enterprise-grade applications across finance, healthcare, and technology.
                My work focuses on transforming complex challenges into efficient, data-driven systems that deliver measurable business outcomes.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Today, I architect and build cloud-native solutions on AWS and Azure,
                leveraging microservices and distributed system design to power innovation at scale.
                For me, software engineering isn’t just a career — it’s a continuous journey of learning, leadership,
                and building technology that truly matters.
              </p>
            </div>

            {/* Expertise Areas - 2x2 Grid */}
            <div className="grid grid-cols-2 gap-4">
              {expertiseAreas.map((area, index) => (
                <div key={index} className="glass rounded-2xl p-6 text-center hover:bg-white/10 transition-all duration-300 animate-slide-up" style={{ animationDelay: `${index * 200}ms` }}>
                  <h4 className="text-2xl md:text-3xl font-bold gradient-text mb-2">
                    {area.title}
                  </h4>
                  <p className="text-gray-400 text-sm">
                    {area.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Core Values */}
          <div className="animate-slide-up delay-200">
            <h3 className="text-2xl font-bold mb-8 text-center lg:text-left">
              Core Values & Principles
            </h3>

            <div className="space-y-6">
              {coreValues.map((value, index) => (
                <div key={index} className="glass rounded-2xl p-6 hover:bg-white/10 transition-all duration-300">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">{value.icon}</span>
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white mb-3">
                        {value.title}
                      </h4>
                      <p className="text-gray-400 leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>



        {/* Quote Section */}
        <div className="text-center animate-slide-up">
          <div className="glass rounded-2xl p-12 max-w-4xl mx-auto">
            <blockquote className="text-2xl md:text-3xl font-light text-gray-300 italic leading-relaxed mb-6">
              "Every project I take on is more than code—it's a responsibility to create solutions that make a real-world difference."
            </blockquote>
            <cite className="text-primary-400 font-semibold">
              - Sushanth Kodipyaka
            </cite>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About