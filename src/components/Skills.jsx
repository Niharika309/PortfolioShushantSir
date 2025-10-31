const Skills = () => {
  const skillCategories = [
    {
      title: "Backend Development",
      icon: "💻",
      skills: ["Java", "Spring Boot", "Spring MVC", "Spring Data JPA", "Hibernate ORM", "RESTful APIs", "Microservices", "Node.js", "Python", "Django"]
    },
    {
      title: "Frontend Development", 
      icon: "🎨",
      skills: ["React.js", "Angular", "TypeScript", "JavaScript ES6+", "HTML5", "CSS3", "Redux", "Next.js", "Bootstrap", "Material UI"]
    },
    {
      title: "Cloud & DevOps",
      icon: "☁️", 
      skills: ["AWS (EC2, Lambda, S3, RDS)", "Azure (ACS, Functions)", "GCP", "Docker", "Kubernetes", "Jenkins", "GitHub Actions", "CI/CD Pipelines"]
    },
    {
      title: "Databases",
      icon: "🗄️",
      skills: ["MySQL", "PostgreSQL", "MongoDB", "Oracle", "SQL Server", "Redis", "Database Optimization", "Indexing & Partitioning"]
    },
    {
      title: "Architecture & Design",
      icon: "🏗️",
      skills: ["System Design", "Microservices Architecture", "Event Driven Architecture", "Design Patterns"]
    },
    {
      title: "Tools & Technologies",
      icon: "🔧",
      skills: ["Git/GitHub", "Maven", "IntelliJ IDEA", "VS Code", "Postman", "JIRA", "Agile/Scrum"]
    },
    {
      title: "Security & Testing",
      icon: "🔒",
      skills: ["OAuth 2.0", "JWT", "Spring Security", "JUnit", "Mockito", "Integration Testing"]
    },
    {
      title: "Emerging Technologies",
      icon: "⚡",
      skills: ["AI/ML Integration", "Apache Kafka", "Event Streaming", "GraphQL", "WebSockets", "Blockchain Basics"]
    }
  ]

  const professionalJourney = [
    {
      position: "Java Software Developer (Full Stack)",
      company: "Huntington National Bank",
      industry: "Banking/Finance - Microservices, AWS, Spring Boot, Next.js",
      period: "May 2024 - Present",
      side: "left"
    },
    {
      position: "Software Developer (Java Full Stack)",
      company: "Anthem (Elevance Health)",
      industry: "Insurance - Angular, Azure, Kubernetes, Terraform",
      period: "May 2022 - July 2023",
      side: "right"
    },
    {
      position: "Java Software Engineer",
      company: "UnitedHealth Group",
      industry: "Healthcare - Spring Boot, React, AWS, Docker",
      period: "Jan 2021 - Apr 2022",
      side: "left"
    }
  ]

  const education = [
    {
      degree: "Master of Science, Computer Science",
      institution: "University of North Texas",
      description: "Advanced studies in software engineering, algorithms and system design",
      period: "Graduated May 2025",
      icon: "🎓"
    },
    {
      degree: "Bachelor of Technology",
      institution: "Vidhya Jyothi Institute of Technology",
      description: "Foundation in computer science, programming, and engineering principles",
      period: "Graduated",
      icon: "🎓"
    }
  ]

  const certifications = [
    "AWS Certified Developer",
    "GenAI for Software Developers (IBM)",
    "Cisco Network Essentials Badge",
    "ISC2 Candidate",
    "Java Full Stack Developer (Udemy)",
    "Master Kafka in Production (Udemy)",
    "MCP (Anthropic)",
    "Azure Developer",
    "SQL & NoSQL (Oracle)",
    "Spring Boot MVC (Udemy)",
    "Hibernate & JPA (Udemy)",
    "JIRA (Atlassian Senior Specialist)",
    "AWS Cloud Practitioner (Udemy)",
    "GCP Certified (Google)",
    "Python (Google)"
  ]

  return (
    <section id="skills" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            A comprehensive toolkit for building modern, scalable applications across the full technology stack.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {skillCategories.map((category, categoryIndex) => (
            <div key={category.title} className="animate-slide-up" style={{animationDelay: `${categoryIndex * 100}ms`}}>
              <div className="glass rounded-2xl p-6 h-full hover:bg-white/10 transition-all duration-300">
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 bg-primary-500/20 rounded-xl flex items-center justify-center mr-3">
                    <span className="text-xl">{category.icon}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    {category.title}
                  </h3>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1.5 bg-white/5 text-gray-300 rounded-lg text-sm font-medium border border-white/10 hover:bg-primary-500/20 hover:text-primary-300 transition-all duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Professional Journey Section */}
        <div className="animate-slide-up mb-20">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Professional Journey
            </h3>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-primary-500 to-secondary-500"></div>

            <div className="space-y-12">
              {professionalJourney.map((job, index) => (
                <div key={index} className={`relative flex items-center ${job.side === 'left' ? 'justify-start' : 'justify-end'} animate-slide-up`} style={{animationDelay: `${index * 300}ms`}}>
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary-500 rounded-full border-4 border-slate-900 shadow-lg shadow-primary-500/50 z-10"></div>
                  
                  {/* Job card */}
                  <div className={`w-5/12 ${job.side === 'left' ? 'pr-8' : 'pl-8'}`}>
                    <div className="glass rounded-2xl p-6 hover:bg-white/10 transition-all duration-300">
                      <h4 className="text-xl font-bold text-white mb-2">
                        {job.position}
                      </h4>
                      <h5 className="text-lg text-primary-400 font-semibold mb-3">
                        {job.company}
                      </h5>
                      <p className="text-gray-400 text-sm mb-3 leading-relaxed">
                        {job.industry}
                      </p>
                      <span className="text-secondary-400 font-medium text-sm">
                        {job.period}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Education Section */}
        <div className="mb-20 animate-slide-up">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Education
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {education.map((edu, index) => (
              <div key={index} className="glass rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 animate-slide-up" style={{animationDelay: `${index * 200}ms`}}>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">{edu.icon}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-white mb-2">
                      {edu.degree}
                    </h4>
                    <h5 className="text-lg text-primary-400 font-semibold mb-3">
                      {edu.institution}
                    </h5>
                    <p className="text-gray-400 text-sm mb-3 leading-relaxed">
                      {edu.description}
                    </p>
                    <span className="text-secondary-400 font-medium text-sm">
                      {edu.period}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications & Achievements Section */}
        <div className="animate-slide-up">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Certifications & Achievements
            </h3>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="flex flex-wrap gap-3 justify-center">
              {certifications.map((cert, index) => (
                <span 
                  key={index}
                  className="px-4 py-2 glass rounded-xl text-gray-300 text-sm font-medium hover:bg-primary-500/20 hover:text-primary-300 transition-all duration-300 animate-slide-up"
                  style={{animationDelay: `${index * 50}ms`}}
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills