import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Clock, Smile, ArrowRight, X } from 'lucide-react';
import { initialBlogPosts } from '../data/initialData';
import { BlogPost } from '../types';
import { Card3DTilt } from './Motion3D';

export const BlogSection: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <section id="blog" className="py-16 lg:py-24 bg-gradient-to-b from-[#0F172A] via-[#0B132B] to-[#0F172A] text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 text-xs font-bold text-cyan-300 border border-cyan-500/30 shadow-2xs">
            <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
            <span>Guías & Consejos de Estética Dental</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-syne">
            BLOG DE DISEÑO DE <span className="text-holographic">SONRISA 3D</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-outfit">
            Aprende sobre materiales dentales, mantenimiento de carillas cerámicas, tecnología 3D DSD y las mejores prácticas clínicas.
          </p>
        </div>

        {/* Blog Grid with 3D Tilt */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {initialBlogPosts.map((post) => (
            <Card3DTilt key={post.id} maxTilt={8} scaleOnHover={1.02} depth={15} className="h-full">
              <article
                className="bg-[#1E293B] rounded-3xl border border-slate-800 shadow-md hover:shadow-2xl transition-all overflow-hidden flex flex-col justify-between group cursor-pointer h-full preserve-3d"
                onClick={() => setSelectedPost(post)}
              >
                <div>
                  <div className="relative aspect-video overflow-hidden bg-neutral-950">
                    <img
                      src={post.imagen}
                      alt={post.titulo}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <span className="absolute bottom-3 left-3 bg-[#0F172A]/90 backdrop-blur-md text-cyan-300 text-[10px] font-black px-2.5 py-1 rounded-lg border border-cyan-500/30">
                      {post.categoria}
                    </span>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-3 text-[11px] text-slate-400 font-mono">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-cyan-400" /> {post.tiempoLectura}
                      </span>
                      <span>•</span>
                      <span>{post.fecha}</span>
                    </div>

                    <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition leading-snug font-syne">
                      {post.titulo}
                    </h3>

                    <p className="text-xs text-slate-300 leading-relaxed line-clamp-3 font-outfit">
                      {post.extracto}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-3.5 bg-[#0F172A] border-t border-slate-800 flex items-center justify-between text-xs font-semibold text-cyan-400">
                  <span className="text-[11px] text-slate-400">{post.autor}</span>
                  <span className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform font-bold">
                    Leer artículo <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
            </Card3DTilt>
          ))}
        </div>

        {/* Reading Modal */}
        {selectedPost && (
          <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#1E293B] max-w-2xl w-full rounded-3xl p-6 md:p-8 space-y-5 shadow-2xl border border-slate-700 max-h-[85vh] overflow-y-auto text-white relative"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">{selectedPost.categoria}</span>
                  <h3 className="text-2xl font-bold text-white mt-1 font-syne">{selectedPost.titulo}</h3>
                  <div className="flex items-center gap-3 text-xs text-slate-400 mt-2 font-mono">
                    <span>{selectedPost.autor}</span>
                    <span>•</span>
                    <span>{selectedPost.fecha}</span>
                    <span>•</span>
                    <span>{selectedPost.tiempoLectura}</span>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedPost(null)} 
                  className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <img src={selectedPost.imagen} alt={selectedPost.titulo} className="w-full h-56 rounded-2xl object-cover border border-slate-700" />

              <div className="space-y-3 text-xs text-slate-300 leading-relaxed font-outfit">
                <p className="font-semibold text-sm text-cyan-200">{selectedPost.extracto}</p>
                <p>El diseño de sonrisa contemporáneo combina la precisión micrométrica de la tecnología CAD/CAM con el talento artístico de ceramistas expertos. La armonía entre los labios, el contorno gingival y la forma de cada diente asegura un resultado natural que respeta la biología bucal.</p>
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end">
                <button
                  onClick={() => setSelectedPost(null)}
                  className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold rounded-xl transition cursor-pointer"
                >
                  Cerrar Artículo
                </button>
              </div>
            </motion.div>
          </div>
        )}

      </div>
    </section>
  );
};
