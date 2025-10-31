const Contact = () => {
  return (
    <section id="contact" className="py-20 px-6 bg-black/20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Let's Work Together
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Ready to bring your ideas to life? Let's discuss your next project
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Contact Info */}
          <div className="animate-slide-up">
            <div className="glass rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-8 text-primary-500">Get In Touch</h3>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary-500/20 rounded-xl flex items-center justify-center">
                    <span className="text-primary-400 text-xl">📧</span>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Email</p>
                    <p className="text-white font-semibold">john.doe@example.com</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-secondary-500/20 rounded-xl flex items-center justify-center">
                    <span className="text-secondary-400 text-xl">📱</span>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Phone</p>
                    <p className="text-white font-semibold">+1 (555) 123-4567</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary-500/20 rounded-xl flex items-center justify-center">
                    <span className="text-primary-400 text-xl">📍</span>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Location</p>
                    <p className="text-white font-semibold">San Francisco, CA</p>
                  </div>
                </div>
              </div>
              
              {/* Social Links */}
              <div className="mt-8 pt-8 border-t border-white/10">
                <p className="text-gray-400 text-sm mb-4">Follow me on</p>
                <div className="flex space-x-4">
                  <a href="#" className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-primary-500/20 transition-all duration-300">
                    <span className="text-primary-400">💼</span>
                  </a>
                  <a href="#" className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-primary-500/20 transition-all duration-300">
                    <span className="text-primary-400">🐙</span>
                  </a>
                  <a href="#" className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-primary-500/20 transition-all duration-300">
                    <span className="text-primary-400">🐦</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="animate-slide-up delay-200">
            <div className="glass rounded-2xl p-8">
              <form className="space-y-6">
                <div>
                  <label className="block text-gray-300 text-sm font-semibold mb-2">
                    Name
                  </label>
                  <input 
                    type="text"
                    className="w-full glass rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all duration-300"
                    placeholder="Your name"
                  />
                </div>
                
                <div>
                  <label className="block text-gray-300 text-sm font-semibold mb-2">
                    Email
                  </label>
                  <input 
                    type="email"
                    className="w-full glass rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all duration-300"
                    placeholder="your.email@example.com"
                  />
                </div>
                
                <div>
                  <label className="block text-gray-300 text-sm font-semibold mb-2">
                    Subject
                  </label>
                  <input 
                    type="text"
                    className="w-full glass rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all duration-300"
                    placeholder="Project discussion"
                  />
                </div>
                
                <div>
                  <label className="block text-gray-300 text-sm font-semibold mb-2">
                    Message
                  </label>
                  <textarea 
                    rows="5"
                    className="w-full glass rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all duration-300 resize-none"
                    placeholder="Tell me about your project..."
                  ></textarea>
                </div>
                
                <button 
                  type="submit"
                  className="w-full glass rounded-xl px-6 py-4 text-lg font-semibold hover:bg-primary-500/20 transition-all duration-300 hover:scale-105 animate-glow"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Download Resume Section */}
        <div className="animate-slide-up">
          <div className="glass rounded-2xl p-8 max-w-2xl mx-auto text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
              Download Resume
            </h3>
            
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Get a detailed overview of my experience, skills, and achievements.
            </p>
            
            <div className="space-y-4">
              <a 
                href="/resume.docx" 
                download
                className="w-full bg-primary-500 hover:bg-primary-600 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-3"
              >
                <span>📥</span>
                <span>Download Resume (DOCX)</span>
              </a>
              
              <a 
                href="/cover-letter.pdf" 
                download
                className="w-full glass hover:bg-white/10 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center space-x-3"
              >
                <span>📥</span>
                <span>Download Cover Letter</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact