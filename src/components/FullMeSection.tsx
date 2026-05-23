/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Linkedin, Github, FileText, Cpu, Brain, Layers, Briefcase, GraduationCap, Code, Rocket, ExternalLink } from 'lucide-react';

type Section = 'overview' | 'projects' | 'skills' | 'experience' | 'education' | 'resume';

export default function FullMeSection() {
  const [activeTab, setActiveTab] = useState<Section>('overview');
  const [showAllProjects, setShowAllProjects] = useState(false);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Brain, color: 'bg-tech', textColor: 'text-black' },
    { id: 'projects', label: 'Projects', icon: Rocket, color: 'bg-tech', textColor: 'text-black' },
    { id: 'skills', label: 'Skills & Tools', icon: Code, color: 'bg-tech', textColor: 'text-black' },
    { id: 'experience', label: 'Experiences', icon: Briefcase, color: 'bg-tech', textColor: 'text-black' },
    { id: 'education', label: 'Education', icon: GraduationCap, color: 'bg-tech', textColor: 'text-black' },
    { id: 'resume', label: 'Resume', icon: FileText, color: 'bg-tech', textColor: 'text-black' },
  ];

  const allProjects = [
    {
      title: "FinSight RAG Platform",
      description: "Production-ready RAG platform for financial intelligence with multi-agent orchestration and hybrid search.",
      tags: ['Python', 'FastAPI', 'PGVector', 'LangChain'],
      isLive: true
    },
    {
      title: "Quantitative Trading Engine",
      description: "Engineered a feature engineering and risk-scoring layer on structured financial time-series data for algorithmic trading.",
      tags: ['Python', 'Signal Generation', 'Risk Modeling']
    },
    {
      title: "Predictive Medical Imaging",
      description: "Engineered a U-Net deep learning model for automated lung CT-scan segmentation using DICOM datasets.",
      tags: ['Python', 'SimpleITK', 'NumPy', 'U-Net']
    },
    {
      title: "Retail Analytics Solution",
      description: "Full-stack retail analytics solution with SQL-based ETL and interactive Power BI dashboards for business intelligence.",
      tags: ['SQL', 'Power BI', 'ETL', 'Excel']
    },
    {
      title: "Fast Fashion Market Analysis",
      description: "Survey-based research on 300+ students to analyze price sensitivity and brand loyalty trends using behavioral data.",
      tags: ['Python', 'Power BI', 'Market Research']
    },
    {
      title: "Image Captioning System",
      description: "Optimized CNN-Transformer architecture with attention mechanism, achieving high BLEU scores on MS COCO dataset.",
      tags: ['TensorFlow', 'Deep Learning', 'Attention']
    }
  ];

  const visibleProjects = showAllProjects ? allProjects : allProjects.slice(0, 3);

  const content = {
    overview: (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-12 space-y-8">
          <div className="font-mono text-xl md:text-2xl leading-tight font-black uppercase tracking-tight text-black space-y-10">
            <div>
              <p className="mb-5">
                I'm an ECE student at <span className="bg-black text-white px-2">NIT Karnataka</span> with an engineering brain that refuses to stay in one lane.
              </p>
              <p className="mb-5">
                Shipped production-grade RAG platforms and trading systems. Led Venture SIG at IET NITK-a finance and business consultancy club. Also snuck into MBA courses for two semesters because org design and operations strategy sounded more interesting than whatever ECE elective was on offer.
              </p>
              <p>
                Worked across domains most people keep separate. For me, the interesting work has always lived at the intersection.
              </p>
            </div>
            <div className="w-full p-6 border-4 border-black bg-bg-dark brutalist-shadow relative overflow-hidden group">
              <h3 className="text-xs font-mono uppercase tracking-[0.3em] mb-4 text-black font-black flex items-center gap-2">
                <div className="w-3 h-3 bg-tech" />
                The ADHD Angle
              </h3>
              <p className="text-xl md:text-2xl italic font-display font-black uppercase tracking-wide leading-[1.4] text-white">
                <span className="bg-black px-2 py-1 box-decoration-break-clone">
                  "I'm not hiding it. It's why I can go from zero-to-obsessed on a new domain in a week. It's why I'll be the most energetic person in your standup. I don't know yet which lane I'll commit to, but I'll be exceptional in whichever one I pick."
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    ),
    projects: (
      <div className="space-y-6">
        {visibleProjects.map((project) => (
          <motion.div 
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            key={project.title}
            className="group border-4 border-black p-6 bg-white brutalist-shadow hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all duration-300 ease-out"
          >
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-2xl font-display font-black uppercase">{project.title}</h4>
              {project.isLive && (
                <div className="px-2 py-1 bg-tech text-black font-mono text-[10px] font-black uppercase tracking-widest">Live</div>
              )}
            </div>
            <p className="font-mono text-sm uppercase font-black text-black/70 mb-4 tracking-tight leading-tight">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tags.map(tag => (
                <span key={tag} className="text-[10px] font-mono font-black border border-black px-2 py-0.5">{tag}</span>
              ))}
            </div>
          </motion.div>
        ))}

        <button 
          onClick={() => setShowAllProjects(!showAllProjects)}
          className="w-full py-4 border-4 border-black bg-black text-tech font-display text-2xl uppercase font-black hover:bg-tech hover:text-black transition-colors brutalist-shadow active:translate-y-1 active:shadow-none pointer-events-auto"
        >
          {showAllProjects ? 'SHOW_LESS' : 'SHOW_MORE'}
        </button>
      </div>
    ),
    skills: (
      <div className="space-y-12">
        {/* Tools Section */}
        <div>
          <h5 className="font-mono text-xs font-black uppercase tracking-[0.2em] mb-6 text-tech bg-black inline-block px-2">Tech_Stack / Production_Tools</h5>
          <div className="flex flex-wrap gap-3">
            {[
              { name: 'Python', icon: 'Py' },
              { name: 'FastAPI', icon: Rocket },
              { name: 'LangChain', icon: Layers },
              { name: 'PyTorch', icon: Brain },
              { name: 'TensorFlow', icon: Cpu },
              { name: 'NumPy / Pandas', icon: 'Da' },
              { name: 'PostgreSQL / PGVector', icon: 'Db' },
              { name: 'SQL', icon: 'Sq' },
              { name: 'ReactJS', icon: Code },
              { name: 'NextJS', icon: Rocket },
              { name: 'Power BI', icon: 'Pb' },
              { name: 'Git / GitHub', icon: Github },
              { name: 'Docker', icon: 'Dk' },
            ].map((tool) => (
              <div key={tool.name} className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-black font-mono text-xs font-black uppercase brutalist-shadow-sm hover:-translate-y-1 transition-all">
                {typeof tool.icon === 'string' ? (
                  <span className="text-tech bg-black px-1 rounded-sm text-[10px]">{tool.icon}</span>
                ) : (
                  <tool.icon className="w-3 h-3 text-tech" />
                )}
                {tool.name}
              </div>
            ))}
          </div>
        </div>

        {/* Core Competencies Section */}
        <div>
          <h5 className="font-mono text-xs font-black uppercase tracking-[0.2em] mb-6 text-tech bg-black inline-block px-2">Core_Competencies / Expertise</h5>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Retrieval-Augmented Generation (RAG)",
              "Multi-Agent AI Orchestration",
              "Structured Financial Analysis",
              "Quantitative Risk Modeling",
              "Deep Learning (U-Net & Transformers)",
              "Medical Image Segmentation",
              "SQL-based ETL & Data Engineering",
              "Business & Strategy Consultancy"
            ].map((skill) => (
              <div key={skill} className="flex items-start gap-3">
                <div className="w-2 h-2 bg-tech mt-1 shrink-0" />
                <span className="font-display text-lg uppercase font-normal tracking-tighter leading-tight text-black/80">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    experience: (
      <div className="space-y-6">
        <div className="relative pl-8 border-l-4 border-black pb-8">
          <div className="absolute -left-[10px] top-0 w-4 h-4 bg-tech border-2 border-black rotate-45" />
          <div className="mb-2">
            <h4 className="text-2xl font-display font-black uppercase">Quantitative research and ML Intern</h4>
          </div>
          <p className="font-mono text-xs font-black uppercase text-black/60 mb-4 tracking-widest bg-bg-dark inline-block px-2">Independent / Quant Research</p>
          <div className="space-y-2 font-mono text-sm uppercase font-black text-black/80 leading-tight">
            <p>• Contracted to build a production-ready RAG platform for financial market intelligence — featuring multi-agent orchestration, hybrid search, and a hybrid LLM architecture that cut API costs by 90%, achieving 95% factual accuracy and sub-2s query latency across the full stack.</p>
            <p>• Engineered a feature engineering and risk-scoring layer on structured financial time-series data for algorithmic trading.</p>
          </div>
        </div>

        <div className="relative pl-8 border-l-4 border-black">
          <div className="absolute -left-[10px] top-0 w-4 h-4 bg-black border-2 border-tech rotate-45" />
          <div className="mb-2">
            <h4 className="text-2xl font-display font-black uppercase">Venture SIG Lead — IET NITK</h4>
          </div>
          <p className="font-mono text-xs font-black uppercase text-black/60 mb-4 tracking-widest bg-bg-dark inline-block px-2">Finance & Business Consultancy Club</p>
          <div className="space-y-2 font-mono text-sm uppercase font-black text-black/80 leading-tight">
            <p>• Leading a selective group of consultants providing strategic insights at the intersection of business and technology.</p>
            <p>• Orchestrating bridge between technical architectures and business feasibility for early-stage ventures.</p>
          </div>
        </div>
      </div>
    ),
    education: (
      <div className="space-y-6">
        <div className="border-4 border-black p-8 bg-white brutalist-shadow">
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div>
              <h4 className="text-3xl font-display font-black uppercase">B.Tech in ECE</h4>
              <p className="text-xl font-display font-black italic text-tech">NIT Karnataka, Surathkal</p>
            </div>
            <div className="font-mono text-sm font-black bg-black text-white px-3 py-1 mt-4 md:mt-0">
              2022 — 2026
            </div>
          </div>
        </div>

        <div className="border-4 border-black p-8 bg-white brutalist-shadow">
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div>
              <h4 className="text-3xl font-display font-black uppercase">Senior Secondary Education (Class 12, Science)</h4>
              <p className="text-xl font-display font-black italic text-tech">Tirumala Educational Institute, Rajahmundry</p>
            </div>
            <div className="font-mono text-sm font-black bg-black text-white px-3 py-1 mt-4 md:mt-0">
              Apr 2020 — Mar 2022
            </div>
          </div>
        </div>
      </div>
    ),
    resume: (
      <div className="flex flex-col items-center justify-center py-12 space-y-8 bg-white border-4 border-black brutalist-shadow">
        <FileText className="w-24 h-24 text-tech stroke-[3px]" />
        <div className="text-center">
          <h4 className="text-4xl font-display font-black uppercase mb-2">The Comprehensive Brief</h4>
          <p className="font-mono text-xs font-black uppercase opacity-60 tracking-[0.2em]">Feel free to look at my resume</p>
        </div>
        <a 
          href="https://www.pdffiller.com/s/xzoFROYqk5"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-4 px-12 py-6 bg-black text-white font-display text-3xl hover:-translate-y-2 hover:shadow-[10px_10px_0_0_#D08C60] transition-all active:scale-95"
        >
          VIEW_RESUME <ExternalLink className="w-6 h-6" />
        </a>
      </div>
    )
  };

  return (
    <section id="about" className="min-h-screen py-20 px-6 flex flex-col items-center bg-bg-dark">
      <div className="max-w-6xl w-full space-y-20">
        
        {/* Title */}
        <div className="text-center relative">
           <h2 className="text-6xl md:text-8xl mb-5 glitch-hover uppercase" data-text="OKAY, BUT WHO ACTUALLY AM I?">
             Okay, but who <br/> <span className="italic font-display text-tech">actually</span> am I?
           </h2>
           <div className="w-48 h-2 bg-black mx-auto" />
        </div>

        {/* Dynamic Subsection Tabs */}
        <div className="space-y-8">
          <div className="flex flex-wrap gap-2 border-b-4 border-black pb-2">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as Section)}
                className={`flex items-center gap-2 px-4 md:px-6 py-3 font-mono text-[10px] md:text-xs font-black uppercase tracking-widest transition-all relative border-2 border-transparent
                  ${activeTab === tab.id 
                    ? `${tab.color} ${tab.textColor} border-black shadow-[4px_4px_0_0_#000]` 
                    : 'bg-white hover:bg-black/5 text-black border-black/10'}`}
              >
                <tab.icon className={`w-4 h-4 ${activeTab === tab.id ? '' : 'opacity-50'}`} />
                {tab.label}
              </button>
            ))}
          </div>

          <div className="min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, ease: 'circOut' }}
              >
                {content[activeTab]}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* What I am looking for / Contact */}
        <div id="contact" className="p-8 border-4 border-black bg-white brutalist-shadow text-center relative overflow-hidden">
           <h3 className="text-5xl md:text-6xl mb-5 font-display leading-[0.9] relative z-10 glitch-hover uppercase" data-text="HIRE ME.">Hire me.</h3>
           <p className="text-black max-w-xl mx-auto font-mono text-sm leading-tight uppercase font-black relative z-10 mb-8">
             If you're building a fintech startup, an AI-first product, or a data-heavy intelligence platform — I'm the one who will figure it out and deliver end-to-end. Let's build something hard.
           </p>
           
           <div className="relative z-10 flex flex-wrap justify-center gap-4">
             <a href="https://mail.google.com/mail/?view=cm&fs=1&to=charankomaram2004@gmail.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-4 bg-bg-dark border-4 border-black text-black font-mono text-xs font-black hover:-translate-y-1 hover:brutalist-shadow transition-all active:scale-95">
               <Mail className="w-4 h-4" /> Gmail
             </a>
             <a href="https://linkedin.com/in/KomaramCharan312" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-4 bg-bg-dark border-4 border-black text-black font-mono text-xs font-black hover:-translate-y-1 hover:brutalist-shadow transition-all active:scale-95">
               <Linkedin className="w-4 h-4" /> LinkedIn
             </a>
             <a href="https://github.com/charan20-source" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-4 bg-bg-dark border-4 border-black text-black font-mono text-xs font-black hover:-translate-y-1 hover:brutalist-shadow transition-all active:scale-95">
               <Github className="w-4 h-4" /> GitHub
             </a>
           </div>
        </div>

      </div>
    </section>
  );
}
