"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-[#0a0a1a] min-h-screen">
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled ? "bg-[#0a0a1a]/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <a href="#home" className="text-2xl font-bold bg-gradient-to-r from-[#00d4ff] to-[#ff6b6b] bg-clip-text text-transparent">
              Unsa Rani
            </a>
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-300 hover:text-[#00d4ff] transition">Home</a>
              <a href="#about" className="text-gray-300 hover:text-[#00d4ff] transition">About</a>
              <a href="#skills" className="text-gray-300 hover:text-[#00d4ff] transition">Skills</a>
              <a href="#contact" className="text-gray-300 hover:text-[#00d4ff] transition">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative pt-16">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#00d4ff]/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#ff6b6b]/20 rounded-full blur-3xl animate-pulse"></div>
        </div>
        <div className="text-center px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-[#00d4ff] to-[#ff6b6b] bg-clip-text text-transparent">
              Unsa Rani Soomro
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-4">
            Full-Stack Developer | CS Student | Educator
          </p>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
            First-semester CS student building full-stack apps while teaching and inspiring others
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact" className="px-8 py-3 bg-gradient-to-r from-[#00d4ff] to-[#ff6b6b] rounded-lg font-semibold hover:shadow-lg hover:shadow-[#00d4ff]/50 transition-all">
              Contact Me
            </a>
            <a href="#about" className="px-8 py-3 border-2 border-[#00d4ff] rounded-lg font-semibold hover:bg-[#00d4ff]/10 transition-all">
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            About <span className="bg-gradient-to-r from-[#00d4ff] to-[#ff6b6b] bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00d4ff] to-[#ff6b6b] mx-auto rounded-full mb-12"></div>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-gray-300 leading-relaxed mb-4">
                I am a first-semester Computer Science student with a strong passion for programming 
                and web development. Alongside my studies, I work as a full-stack developer.
              </p>
              <p className="text-gray-300 leading-relaxed">
                I bring <span className="text-[#00d4ff] font-semibold">3 years of teaching experience</span>, 
                which has sharpened my communication and problem-solving skills. My background includes 
                intermediate education and an additional foundation year.
              </p>
              <div className="mt-6">
                <h3 className="text-xl font-semibold text-[#00d4ff] mb-3"> What Makes Me Different</h3>
                <ul className="space-y-2 text-gray-300">
                  {/* <li> Learning full-stack development in first semester</li> */}
                  <li> 3 years of teaching + coding combined</li>
                  <li> Self-taught developer with real projects</li>
                  <li>Extra foundation year = stronger concepts</li>
                </ul>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 rounded-xl p-6 text-center hover:bg-white/15 transition">
                <div className="text-3xl mb-2">💻</div>
                <div className="text-2xl font-bold text-white">Active</div>
                <div className="text-sm text-gray-400">Full-Stack Dev</div>
              </div>
              <div className="bg-white/10 rounded-xl p-6 text-center hover:bg-white/15 transition">
                <div className="text-3xl mb-2">👩‍🏫</div>
                <div className="text-2xl font-bold text-white">3+ Years</div>
                <div className="text-sm text-gray-400">Teaching</div>
              </div>
              <div className="bg-white/10 rounded-xl p-6 text-center hover:bg-white/15 transition">
                <div className="text-3xl mb-2">📚</div>
                <div className="text-2xl font-bold text-white">Completed</div>
                <div className="text-sm text-gray-400">Foundation Year</div>
              </div>
              <div className="bg-white/10 rounded-xl p-6 text-center hover:bg-white/15 transition">
                <div className="text-3xl mb-2">🎓</div>
                <div className="text-2xl font-bold text-white">1st Sem</div>
                <div className="text-sm text-gray-400">CS Student</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            My <span className="bg-gradient-to-r from-[#00d4ff] to-[#ff6b6b] bg-clip-text text-transparent">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00d4ff] to-[#ff6b6b] mx-auto rounded-full mb-12"></div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white/5 rounded-xl p-6 hover:bg-white/10 transition">
              <h3 className="text-xl font-semibold mb-4 text-[#00d4ff]">💻 Development</h3>
              <ul className="space-y-2 text-gray-300">
                <li>Full-Stack Development</li>
                <li>JavaScript/React/Node.js</li>
                <li>Next.js</li>
                <li>Git & GitHub</li>
              </ul>
            </div>
            <div className="bg-white/5 rounded-xl p-6 hover:bg-white/10 transition">
              <h3 className="text-xl font-semibold mb-4 text-[#00d4ff]">📁 Microsoft Office</h3>
              <ul className="space-y-2 text-gray-300">
                <li>MS Word (Advanced)</li>
                <li>MS Excel (Pivot Tables)</li>
                <li>MS PowerPoint</li>
                <li>Microsoft Access</li>
              </ul>
            </div>
            <div className="bg-white/5 rounded-xl p-6 hover:bg-white/10 transition">
              <h3 className="text-xl font-semibold mb-4 text-[#00d4ff]">⚙️ Technical</h3>
              <ul className="space-y-2 text-gray-300">
                <li>Command Prompt (CMD)</li>
                <li>Batch Scripting</li>
                <li>File Management</li>
                <li>Network Commands</li>
              </ul>
            </div>
            <div className="bg-white/5 rounded-xl p-6 hover:bg-white/10 transition">
              <h3 className="text-xl font-semibold mb-4 text-[#00d4ff]">🚀 Soft Skills</h3>
              <ul className="space-y-2 text-gray-300">
                <li>Communication</li>
                <li>Problem Solving</li>
                <li>Patience & Mentoring</li>
                <li>Fast Learner</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="bg-gradient-to-r from-[#00d4ff] to-[#ff6b6b] bg-clip-text text-transparent">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00d4ff] to-[#ff6b6b] mx-auto rounded-full mb-12"></div>
          <p className="text-xl text-gray-300 mb-4"> raniunsa24@gmail.com</p>
          <p className="text-gray-400 mb-8">Available for freelance projects & internships</p>
          <a href="mailto:raniunsa24@gmail.com" className="inline-block px-8 py-3 bg-gradient-to-r from-[#00d4ff] to-[#ff6b6b] rounded-lg font-semibold hover:shadow-lg hover:shadow-[#00d4ff]/50 transition-all">
            Send Email
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-500 border-t border-white/10">
        <p>© 2026 Unsa Rani Soomro. All rights reserved.</p>
      </footer>
    </div>
  );
}