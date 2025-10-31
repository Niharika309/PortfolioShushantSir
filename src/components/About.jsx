const About = () => {
  const coreValues = [
    {
      icon: "🎯",
      title: "Customer Obsession",
      description: "Every solution I build starts with understanding the customer's real needs and pain points."
    },
    {
      icon: "👥",
      title: "Leadership",
      description: "Leading by example in Agile teams, mentoring junior developers, and driving technical excellence."
    },
    {
      icon: "📈",
      title: "System Scalability",
      description: "Designing systems that grow with business needs, handling millions of transactions efficiently."
    },
    {
      icon: "🔬",
      title: "Research & Innovation",
      description: "Continuously exploring emerging technologies like AI/ML to drive smarter, data-driven solutions."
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
                I fell in love with Java because it gave me the power to build secure, scalable
                systems through its simplicity, portability, and strong ecosystem. But more
                importantly, it allowed me to solve customer problems that make a
                meaningful impact.
              </p>
              <p className="text-gray-300 leading-relaxed mb-6">
                Early in my career, I became fascinated by how technology connects every part of
                business—whether in banking, healthcare, or insurance. I realized that behind
                every process, from transactions to patient care, there's a flow of data waiting to
                be optimized.
              </p>
              <p className="text-gray-300 leading-relaxed">
                This insight drove me to master Java Full Stack development, cloud-native
                architectures, and microservices, where I could transform complex workflows into
                scalable, real-world solutions. Today, I focus on building enterprise-grade systems
                that enable organizations to innovate faster and make smarter, data-driven
                decisions.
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