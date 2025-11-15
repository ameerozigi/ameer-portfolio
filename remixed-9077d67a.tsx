import React, { useState, useEffect } from 'react';
import { Github, Mail, ExternalLink, Code2, Rocket, Users, Award, BookOpen, ChevronRight, Terminal, Blocks } from 'lucide-react';

const XIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&family=Space+Grotesk:wght@400;600;700&display=swap');
  
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-20px); }
  }
  
  @keyframes slideInLeft {
    from { transform: translateX(-100px); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  
  @keyframes slideInRight {
    from { transform: translateX(100px); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  
  @keyframes fadeInUp {
    from { transform: translateY(30px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }
  
  @keyframes bounceIn {
    0% { transform: scale(0.3); opacity: 0; }
    50% { transform: scale(1.05); }
    70% { transform: scale(0.9); }
    100% { transform: scale(1); opacity: 1; }
  }
  
  @keyframes shimmer {
    0% { background-position: -1000px 0; }
    100% { background-position: 1000px 0; }
  }
  
  @keyframes wiggle {
    0%, 100% { transform: rotate(-3deg); }
    50% { transform: rotate(3deg); }
  }
  
  .animate-float { animation: float 3s ease-in-out infinite; }
  .animate-slideInLeft { animation: slideInLeft 0.6s ease-out forwards; }
  .animate-slideInRight { animation: slideInRight 0.6s ease-out forwards; }
  .animate-fadeInUp { animation: fadeInUp 0.6s ease-out forwards; }
  .animate-bounceIn { animation: bounceIn 0.6s ease-out forwards; }
  .animate-shimmer { 
    background: linear-gradient(90deg, transparent, rgba(139,92,246,0.3), transparent);
    background-size: 1000px 100%;
    animation: shimmer 2s infinite;
  }
  .animate-wiggle:hover { animation: wiggle 0.5s ease-in-out; }
  
  .font-display { font-family: 'Space Grotesk', sans-serif; }
  .font-body { font-family: 'Poppins', sans-serif; }
  
  .stagger-1 { animation-delay: 0.1s; }
  .stagger-2 { animation-delay: 0.2s; }
  .stagger-3 { animation-delay: 0.3s; }
  .stagger-4 { animation-delay: 0.4s; }
  .stagger-5 { animation-delay: 0.5s; }
  .stagger-6 { animation-delay: 0.6s; }
`;

const StyleInjector = () => {
  useEffect(() => {
    const styleEl = document.createElement('style');
    styleEl.textContent = styles;
    document.head.appendChild(styleEl);
    return () => document.head.removeChild(styleEl);
  }, []);
  return null;
};

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    const handleScroll = () => setScrollY(window.scrollY);
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const projects = [
    {
      title: "Shardeum",
      category: "Layer 1 Blockchain",
      description: "Building tutorials and sample dApps for a revolutionary sharded blockchain. Educating developers on scalability and dynamic state sharding.",
      tech: ["Solidity", "EVM", "Sharding", "dApp Development"],
      link: "https://github.com/ameerozigi/Shardeum-missions",
      impact: "Ecosystem Growth & Developer Education"
    },
    {
      title: "Elixir",
      category: "DeFi Protocol",
      description: "Core smart contract development for liquidity provisioning and protocol security. Building the future of decentralized finance on testnet.",
      tech: ["Solidity", "DeFi", "Smart Contracts", "Protocol Security"],
      link: "https://github.com/ameerozigi/elixir-project",
      externalLink: "https://www.elixir.xyz/",
      impact: "Protocol Development & Security"
    },
    {
      title: "Tableland",
      category: "Decentralized Database",
      description: "Integrating decentralized SQL databases into Web3 projects. Creating dynamic NFTs and dApps with on-chain queryable data.",
      tech: ["SQL", "Smart Contracts", "NFTs", "Web3 Integration"],
      link: "https://github.com/ameerozigi/tableland-project",
      impact: "Data Infrastructure Innovation"
    },
    {
      title: "Multi-Sender Airdrop",
      category: "Token Distribution",
      description: "Scalable platform enabling token projects to execute bulk airdrops seamlessly with gas optimization and batch processing.",
      tech: ["Solidity", "React", "Batch Processing", "Gas Optimization"],
      link: "https://github.com/ameerozigi/multi-sender-airdrop",
      impact: "10K+ Transactions Processed"
    },
    {
      title: "Farcaster Integration",
      category: "Decentralized Social",
      description: "Building user-controlled social network features. Creating developer onboarding materials and API integration tutorials.",
      tech: ["Protocol Integration", "API", "Social Graph", "Web3"],
      link: "https://github.com/ameerozigi/farcaster-integration",
      externalLink: "https://www.farcaster.xyz/",
      impact: "Developer Onboarding"
    },
    {
      title: "The Graph Subgraphs",
      category: "Data Indexing",
      description: "Developing open APIs for blockchain data indexing. Simplifying dApp data querying with custom subgraph implementations.",
      tech: ["GraphQL", "Indexing", "APIs", "Data Querying"],
      link: "https://github.com/ameerozigi/graph-subgraphs",
      externalLink: "https://thegraph.com/",
      impact: "Enhanced dApp Performance"
    },
    {
      title: "Osmosis",
      category: "DeFi DEX",
      description: "Building on the leading interchain DEX. Contributing to cross-chain liquidity and decentralized exchange infrastructure.",
      tech: ["Cosmos SDK", "DeFi", "Cross-Chain", "Liquidity Pools"],
      link: "https://github.com/ameerozigi",
      externalLink: "https://osmosis.zone/",
      impact: "Cross-Chain DeFi Innovation"
    },
    {
      title: "Arweave",
      category: "Permanent Storage",
      description: "Working with permanent data storage solutions. Building decentralized applications with immutable data persistence.",
      tech: ["Arweave", "Permanent Storage", "Web3", "Decentralized Storage"],
      link: "https://github.com/ameerozigi",
      externalLink: "https://www.arweave.org/",
      impact: "Permanent Data Infrastructure"
    },
    {
      title: "Lens Protocol",
      category: "SocialFi Platform",
      description: "Building on the decentralized social graph. Creating social applications with user-owned content and social primitives.",
      tech: ["Lens Protocol", "SocialFi", "Web3 Social", "Decentralized Social"],
      link: "https://github.com/ameerozigi",
      externalLink: "https://www.lens.dev/",
      impact: "Decentralized Social Innovation"
    }
  ];

  const skills = {
    "Blockchain & Web3": ["Solidity", "Ethereum", "Hyperledger", "Smart Contracts", "IPFS", "Layer 2", "DeFi", "Shardeum", "Tableland"],
    "Development": ["React", "Vue.js", "Node.js", "JavaScript", "MongoDB", "PostgreSQL", "Git"],
    "DevRel & Community": ["Technical Writing", "Workshops", "Hackathons", "Developer Education", "Community Building"]
  };

  const experience = [
    {
      role: "Developer Relations & Web3 Engineer",
      company: "Independent / Ecosystem Contributions",
      period: "2021 - Present",
      achievements: [
        "Built and evangelized Web3 products with comprehensive technical documentation",
        "Drove community adoption through hackathon mentoring and developer workshops",
        "Collaborated with Shardeum, Tableland, and Elixir teams on tooling and UX"
      ]
    },
    {
      role: "Blockchain Developer",
      company: "Freelance & Contract Roles",
      period: "2018 - 2021",
      achievements: [
        "Delivered blockchain solutions across fintech, retail, and digital asset marketplaces",
        "Led smart contract development and decentralized application architecture",
        "Built supply chain systems and voting platforms on Ethereum and Hyperledger"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative font-body">
      <StyleInjector />
      {/* Animated gradient background */}
      <div className="fixed inset-0 opacity-30">
        <div 
          className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-black"
          style={{
            transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`
          }}
        />
      </div>

      {/* Floating grid pattern */}
      <div className="fixed inset-0 opacity-10"
        style={{
          backgroundImage: 'linear-gradient(#8b5cf6 1px, transparent 1px), linear-gradient(90deg, #8b5cf6 1px, transparent 1px)',
          backgroundSize: '50px 50px',
          transform: `translateY(${scrollY * 0.3}px)`
        }}
      />

      {/* Cursor glow effect */}
      <div 
        className="fixed w-96 h-96 rounded-full pointer-events-none mix-blend-screen opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.4) 0%, transparent 70%)',
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
          transition: 'left 0.1s, top 0.1s'
        }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/30 border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2 animate-float">
            <Blocks className="w-8 h-8 text-purple-500 animate-wiggle" />
            <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent font-display">
              AMEER.DEV
            </span>
          </div>
          <div className="flex items-center space-x-8">
            <a href="#about" className="hover:text-purple-400 transition-colors">About</a>
            <a href="#projects" className="hover:text-purple-400 transition-colors">Projects</a>
            <a href="#experience" className="hover:text-purple-400 transition-colors">Experience</a>
            <a href="#contact" className="bg-purple-600 hover:bg-purple-700 px-6 py-2 rounded-full transition-all transform hover:scale-105">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-6xl mx-auto text-center z-10">
          <div className="mb-6 flex justify-center space-x-4">
            <button onClick={() => window.open('https://github.com/ameerozigi', '_blank')}
               className="p-3 bg-white/5 backdrop-blur-sm border border-purple-500/30 rounded-full hover:bg-purple-500/20 transition-all transform hover:scale-110 animate-bounceIn stagger-1 cursor-pointer">
              <Github className="w-6 h-6" />
            </button>
            <button onClick={() => window.open('https://x.com/Ameerhadi072', '_blank')}
               className="p-3 bg-white/5 backdrop-blur-sm border border-purple-500/30 rounded-full hover:bg-purple-500/20 transition-all transform hover:scale-110 animate-bounceIn stagger-2 cursor-pointer">
              <XIcon />
            </button>
            <button onClick={() => window.open('mailto:hadiameer72@gmail.com', '_blank')}
               className="p-3 bg-white/5 backdrop-blur-sm border border-purple-500/30 rounded-full hover:bg-purple-500/20 transition-all transform hover:scale-110 animate-bounceIn stagger-3 cursor-pointer">
              <Mail className="w-6 h-6" />
            </button>
          </div>
          
          <h1 className="text-7xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent font-display animate-fadeInUp">
            Ameer Ozigi
          </h1>
          
          <div className="flex items-center justify-center space-x-3 mb-8 animate-fadeInUp stagger-2">
            <Terminal className="w-6 h-6 text-purple-400 animate-wiggle" />
            <p className="text-2xl md:text-3xl text-gray-300 font-display">
              Blockchain Engineer & Developer Advocate
            </p>
          </div>
          
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed animate-fadeInUp stagger-3">
            Building decentralized products that empower communities. 5+ years bridging the gap between 
            <span className="text-purple-400 font-semibold"> engineering</span> and 
            <span className="text-blue-400 font-semibold"> evangelism</span> — shipping secure, scalable 
            applications while onboarding the next generation of Web3 developers.
          </p>

          <div className="flex justify-center space-x-4 animate-fadeInUp stagger-4">
            <button onClick={() => window.open('#projects', '_self')} className="group px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full font-semibold flex items-center space-x-2 hover:shadow-lg hover:shadow-purple-500/50 transition-all transform hover:scale-105 cursor-pointer">
              <span>View Projects</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button onClick={() => window.open('https://ameerstacksportfolio.framer.website/', '_blank')}
               className="px-8 py-4 bg-white/5 backdrop-blur-sm border border-purple-500/30 rounded-full font-semibold hover:bg-purple-500/20 transition-all transform hover:scale-105 cursor-pointer">
              Previous Portfolio
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-20 max-w-3xl mx-auto">
            <div className="p-6 bg-white/5 backdrop-blur-sm border border-purple-500/30 rounded-2xl animate-slideInLeft stagger-1 hover:scale-105 transition-transform">
              <div className="text-4xl font-bold text-purple-400 mb-2 font-display">5+</div>
              <div className="text-gray-400">Years in Web3</div>
            </div>
            <div className="p-6 bg-white/5 backdrop-blur-sm border border-purple-500/30 rounded-2xl animate-fadeInUp stagger-2 hover:scale-105 transition-transform">
              <div className="text-4xl font-bold text-blue-400 mb-2 font-display">20+</div>
              <div className="text-gray-400">Projects Shipped</div>
            </div>
            <div className="p-6 bg-white/5 backdrop-blur-sm border border-purple-500/30 rounded-2xl animate-slideInRight stagger-3 hover:scale-105 transition-transform">
              <div className="text-4xl font-bold text-cyan-400 mb-2 font-display">1000+</div>
              <div className="text-gray-400">Devs Onboarded</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent font-display animate-fadeInUp">
            About Me
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                I'm a blockchain engineer and developer advocate passionate about building decentralized 
                products that empower communities. My journey in Web3 began in 2018, and I've since dedicated 
                myself to bridging the gap between complex blockchain technology and the developers who bring 
                it to life.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                From writing smart contracts to leading workshops, I thrive at the intersection of development 
                and evangelism. Whether I'm contributing to core protocols like Elixir and Shardeum, or onboarding 
                developers through hackathons and technical content, my mission is to make Web3 accessible and exciting.
              </p>
              <div className="flex space-x-4 pt-4">
                <Award className="w-12 h-12 text-purple-400" />
                <div>
                  <h3 className="font-bold text-xl mb-1">Blockchain Hackathon Winner 2020</h3>
                  <p className="text-gray-400">Developed award-winning dApp judged on scalability & usability</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {Object.entries(skills).map(([category, items]) => (
                <div key={category} className="p-6 bg-white/5 backdrop-blur-sm border border-purple-500/30 rounded-2xl">
                  <h3 className="text-xl font-bold mb-4 text-purple-400">{category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map(skill => (
                      <span key={skill} className="px-3 py-1 bg-purple-500/20 border border-purple-500/30 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-gradient-to-br from-purple-500/10 to-blue-500/10 backdrop-blur-sm border border-purple-500/30 rounded-2xl">
              <BookOpen className="w-8 h-8 text-purple-400 mb-3" />
              <h3 className="text-xl font-bold mb-2">Certified Blockchain Developer</h3>
              <p className="text-gray-400">Blockchain Council • 2020</p>
            </div>
            <div className="p-6 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 backdrop-blur-sm border border-blue-500/30 rounded-2xl">
              <Users className="w-8 h-8 text-blue-400 mb-3" />
              <h3 className="text-xl font-bold mb-2">Certified Scrum Master</h3>
              <p className="text-gray-400">Scrum Alliance • 2019</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent font-display animate-fadeInUp">
            Featured Projects
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <div key={idx} 
                   className="group p-6 bg-white/5 backdrop-blur-sm border border-purple-500/30 rounded-2xl hover:bg-purple-500/10 transition-all transform hover:scale-105 hover:shadow-xl hover:shadow-purple-500/20">
                <div className="flex items-start justify-between mb-4">
                  <Code2 className="w-10 h-10 text-purple-400" />
                  <div className="flex items-center space-x-2">
                    {project.externalLink && (
                      <button onClick={() => window.open(project.externalLink, '_blank')}
                         className="p-2 bg-white/5 rounded-full hover:bg-purple-500/20 transition-all cursor-pointer"
                         title="Visit Project Website">
                        <ExternalLink className="w-5 h-5" />
                      </button>
                    )}
                    <button onClick={() => window.open(project.link, '_blank')}
                       className="p-2 bg-white/5 rounded-full hover:bg-purple-500/20 transition-all cursor-pointer"
                       title="View on GitHub">
                      <Github className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold mb-2 font-display">{project.title}</h3>
                <p className="text-sm text-purple-400 mb-3">{project.category}</p>
                <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map(tech => (
                    <span key={tech} className="px-2 py-1 bg-blue-500/20 border border-blue-500/30 rounded text-xs">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="pt-4 border-t border-purple-500/30">
                  <p className="text-sm text-gray-400 flex items-center space-x-2">
                    <Rocket className="w-4 h-4" />
                    <span>{project.impact}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="relative py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent font-display animate-fadeInUp">
            Experience
          </h2>
          
          <div className="space-y-8">
            {experience.map((exp, idx) => (
              <div key={idx} className="p-8 bg-white/5 backdrop-blur-sm border border-purple-500/30 rounded-2xl">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold mb-2 font-display">{exp.role}</h3>
                    <p className="text-purple-400 text-lg">{exp.company}</p>
                  </div>
                  <span className="text-gray-400 mt-2 md:mt-0">{exp.period}</span>
                </div>
                
                <ul className="space-y-3">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-start space-x-3 text-gray-300">
                      <ChevronRight className="w-5 h-5 text-purple-400 flex-shrink-0 mt-1" />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent font-display animate-fadeInUp">
            Let's Build Together
          </h2>
          <p className="text-xl text-gray-300 mb-12">
            Whether you're looking for a blockchain engineer, developer advocate, or just want to chat about Web3 — I'd love to connect.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-6 mb-12">
            <button onClick={() => window.open('mailto:hadiameer72@gmail.com', '_blank')}
               className="group px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full font-semibold flex items-center justify-center space-x-2 hover:shadow-lg hover:shadow-purple-500/50 transition-all transform hover:scale-105 cursor-pointer">
              <Mail className="w-5 h-5" />
              <span>hadiameer72@gmail.com</span>
            </button>
            <button onClick={() => window.open('tel:+2348136949793', '_self')}
               className="px-8 py-4 bg-white/5 backdrop-blur-sm border border-purple-500/30 rounded-full font-semibold hover:bg-purple-500/20 transition-all transform hover:scale-105 cursor-pointer">
              +234 813 694 9793
            </button>
          </div>

          <div className="flex justify-center space-x-6">
            <button onClick={() => window.open('https://github.com/ameerozigi', '_blank')}
               className="p-4 bg-white/5 backdrop-blur-sm border border-purple-500/30 rounded-full hover:bg-purple-500/20 transition-all transform hover:scale-110 cursor-pointer">
              <Github className="w-7 h-7" />
            </button>
            <button onClick={() => window.open('https://x.com/Ameerhadi072', '_blank')}
               className="p-4 bg-white/5 backdrop-blur-sm border border-purple-500/30 rounded-full hover:bg-purple-500/20 transition-all transform hover:scale-110 cursor-pointer">
              <div className="w-7 h-7">
                <XIcon />
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-8 px-6 border-t border-purple-500/20">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>© 2024 Ameer Ozigi. Building the decentralized future, one block at a time.</p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;