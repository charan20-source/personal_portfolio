/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { DomainData } from '../constants';
import { ExternalLink, Award, Briefcase, Zap, ArrowRight } from 'lucide-react';

interface DomainSectionProps {
  domain: DomainData;
}

export default function DomainSection({ domain }: DomainSectionProps) {
  return (
    <div 
      className="py-4 md:py-8 px-6 flex flex-col items-center"
      style={{ '--accent': domain.color } as React.CSSProperties}
    >
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
        
        {/* Left: Hero Info */}
        <div className="lg:col-span-12 mb-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-2">
               <div className="w-12 h-1 bg-black" />
               <span className="font-mono text-xs uppercase tracking-widest text-black font-black">{domain.name} Domain</span>
            </div>
            <h2 className="text-4xl md:text-5xl mb-2 text-bg-dark font-display leading-[1.0] uppercase tracking-tighter">
              {domain.id === 'finance' || domain.id === 'business' || domain.id === 'business-product' ? (
                <span className="text-black">{domain.hiringQuery}</span>
              ) : (
                <>You need a <span className="text-black">{domain.id.toUpperCase()}</span> person?</>
              )}
            </h2>
            <p className="text-lg md:text-xl font-editorial italic text-black font-black">
              "{domain.tagline}"
            </p>
          </motion.div>
        </div>

        {/* Column 1: Skills & Certs */}
        <div className="lg:col-span-4 space-y-8">
          {domain.bridges && domain.bridges.length > 0 && (
            <div className="mb-10 p-6 bg-white border-4 border-black brutalist-shadow-sm">
              <h3 className="text-xl mb-6 flex items-center gap-2 font-mono uppercase tracking-tighter text-black font-black">
                <ArrowRight className="w-5 h-5 text-tech" />
                Connectivity Grid
              </h3>
              <div className="space-y-4">
                {domain.bridges.map((bridge, i) => (
                  <div key={i} className="group flex flex-col gap-2 p-3 bg-bg-dark border-2 border-black/20 hover:border-black transition-all">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[10px] font-black bg-black text-white px-2 py-0.5 uppercase tracking-widest">{domain.name}</span>
                      <ArrowRight className="w-3 h-3 text-black" />
                      <span className="font-mono text-[10px] font-black border-2 border-black px-2 py-0.5 uppercase tracking-widest bg-white">{bridge.to}</span>
                    </div>
                    <p className="text-[11px] font-mono font-black uppercase text-black leading-tight italic pl-1 border-l-2 border-tech">
                      {bridge.context}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {domain.skills && domain.skills.length > 0 && (
            <div>
              <h3 className="text-xl mb-3 flex items-center gap-2 font-mono uppercase tracking-tighter text-black font-black">
                <Zap className="w-5 h-5" />
                Skill Map
              </h3>
              <div className="flex flex-wrap gap-2">
                {domain.skills.map((skill) => (
                  <span 
                    key={skill}
                    className="px-4 py-2 bg-black text-white border-2 border-black rounded-none text-xs font-mono font-bold hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[4px_4px_0px_0px_white] transition-all cursor-crosshair shadow-[2px_2px_0px_0px_white]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {domain.certifications.length > 0 && (
            <div>
              <h3 className="text-xl mb-3 flex items-center gap-2 font-mono uppercase tracking-tighter text-black font-black">
                <Award className="w-5 h-5" />
                Validated
              </h3>
              <div className="space-y-3">
                {domain.certifications.map((cert) => (
                  <div key={cert} className="flex items-start gap-3 p-3 bg-bg-dark border-4 border-black rounded-none brutalist-shadow">
                    <div className="w-3 h-3 mt-1 bg-black" />
                    <span className="text-xs font-mono uppercase font-black">{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Column 2: Projects */}
        <div className="lg:col-span-8 space-y-6">
          <div>
            <h3 className="text-xl mb-4 flex items-center gap-2 font-mono uppercase tracking-tighter text-black font-black">
              <ExternalLink className="w-5 h-5" />
              Shipments
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {domain.projects.map((project, i) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group p-4 bg-bg-dark border-4 border-black rounded-none brutalist-shadow hover:bg-black hover:text-white transition-all cursor-pointer"
                  style={{ '--hover-color': domain.color } as any}
                >
                  <h4 className="text-2xl font-display mb-1 group-hover:text-bg-dark transition-colors">{project.title}</h4>
                  {project.contextTag && (
                    <div className="mb-3">
                      <span className="text-[9px] font-mono font-black uppercase bg-bg-dark text-black px-1.5 py-0.5 border-2 border-black group-hover:bg-white transition-colors italic">
                        {project.contextTag}
                      </span>
                    </div>
                  )}
                  <p className="text-sm font-mono opacity-70 mb-4 leading-tight font-black">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((s) => (
                       <span key={s} className="text-[10px] font-mono font-black uppercase border-2 border-black px-1">{s}</span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {domain.internship && (
            <div className="p-4 border-4 border-black rounded-none relative overflow-hidden bg-bg-dark brutalist-shadow">
               <Briefcase className="absolute right-4 top-4 w-20 h-20 opacity-5" style={{ color: domain.color }} />
               <div className="relative z-10">
                  <div className="text-[10px] font-mono uppercase tracking-widest opacity-50 mb-2 font-black">History Log</div>
                  <h4 className="text-3xl font-display mb-1 text-black">{domain.internship.role}</h4>
                  <div className="text-sm font-mono opacity-100 mb-4 font-black" style={{ color: domain.color }}>@ {domain.internship.company} — {domain.internship.period}</div>
                  <ul className="space-y-3">
                    {domain.internship.highlights.map((h, i) => (
                      <li key={i} className="text-xs font-mono leading-tight flex gap-3 lowercase text-black font-black">
                        <span className="opacity-30">{'>>'}</span> {h}
                      </li>
                    ))}
                  </ul>
               </div>
            </div>
          )}

          {/* What I'd Bring */}
          {domain.whatIBring.length > 0 && (
            <div className="pt-4 border-t-4 border-black">
              <h3 className="font-display text-2xl uppercase tracking-widest text-black mb-4">What I'd bring to your team</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                 {domain.whatIBring.map((text, i) => (
                   <div key={i} className="space-y-2">
                      <div className="w-12 h-1 bg-black" />
                      <p className="text-base leading-tight font-black italic text-bg-dark">"{text}"</p>
                   </div>
                 ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
