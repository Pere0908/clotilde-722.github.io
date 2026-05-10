import React, { useRef, useState } from 'react';
import { SectionCard } from './components/SectionCard';
import { CircularScore } from './components/CircularScore';
import { PROGRAM_DATA, GLOBAL_EVALUATION } from './constants';
import { Radio, Download, Loader2, Award, Info } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

function App() {
  const dashboardRef = useRef<HTMLDivElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const downloadPDF = async () => {
    const element = document.getElementById('dashboard-content');
    if (!element) return;
    
    setIsGenerating(true);
    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#0b1121',
        logging: false,
        onclone: (clonedDoc) => {
          // Aseguramos que el elemento clonado tenga el fondo correcto para la captura
          const el = clonedDoc.getElementById('dashboard-content');
          if (el) el.style.backgroundColor = '#0b1121';
        }
      });

      const imgData = canvas.toDataURL('image/png');
      
      // Calculamos dimensiones en puntos (pt) para jsPDF
      // 1px = 0.75pt aproximadamente
      const imgWidth = canvas.width * 0.75 / 2; // Dividimos por el scale para volver a tamaño original
      const imgHeight = canvas.height * 0.75 / 2;

      const pdf = new jsPDF({
        orientation: imgWidth > imgHeight ? 'landscape' : 'portrait',
        unit: 'pt',
        format: [imgWidth, imgHeight]
      });

      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      pdf.save('Panel_Control_Gestion_Objetivo_La_Luna.pdf');
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Hubo un error al generar el PDF. Por favor, inténtalo de nuevo.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1121] text-slate-200 p-4 md:p-8 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
      <div id="dashboard-content" className="max-w-[1600px] mx-auto p-4 md:p-8 rounded-xl">
        {/* Header */}
        <header className="mb-8">
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 border-b-4 border-blue-500 rounded-t-lg p-6 shadow-2xl">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                      <div className="bg-blue-600 p-3 rounded-full shadow-lg shadow-blue-900/50">
                          <Radio size={32} className="text-white" />
                      </div>
                      <div>
                          <h1 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-tighter">
                              Sistema de Valoración Clotilde
                          </h1>
                          <h2 className="text-blue-400 font-medium">
                              Valoración del Programa "Objetivo La Luna" (Edición 722) | Target: "Explorador Intelectual Maduro"
                          </h2>
                      </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                      <button 
                          onClick={downloadPDF}
                          disabled={isGenerating}
                          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 text-white px-4 py-2 rounded-lg font-bold transition-all shadow-lg shadow-blue-900/40 active:scale-95 no-print"
                      >
                          {isGenerating ? (
                              <Loader2 size={18} className="animate-spin" />
                          ) : (
                              <Download size={18} />
                          )}
                          {isGenerating ? 'Generando...' : 'Descargar PDF'}
                      </button>

                      <div className="flex gap-4 text-xs font-mono text-slate-400 bg-slate-950/50 p-3 rounded-lg border border-slate-800">
                          <div className="flex flex-col">
                              <span>FECHA</span>
                              <span className="text-white">EDICIÓN 722</span>
                          </div>
                          <div className="w-px bg-slate-700"></div>
                          <div className="flex flex-col">
                              <span>ESTADO</span>
                              <span className="text-green-400">ANALIZADO</span>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
        </header>

        {/* Global Evaluation Section */}
        <section className="mb-8">
          <div className="bg-slate-800/40 backdrop-blur-md border border-blue-500/30 rounded-xl p-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Award size={120} className="text-blue-400" />
            </div>
            
            <div className="flex flex-col md:flex-row gap-8 items-center relative z-10">
              <div className="flex flex-col items-center gap-2 shrink-0">
                <div className="bg-slate-900/80 rounded-full p-2 border border-blue-500/20 shadow-inner">
                  <CircularScore score={GLOBAL_EVALUATION.score} />
                </div>
                <div className="text-center">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Valoración Global</span>
                  <p className="text-blue-400 font-bold text-sm">{GLOBAL_EVALUATION.label}</p>
                </div>
              </div>

              <div className="flex-grow space-y-4">
                <div className="flex items-start gap-3">
                  <Award className="text-blue-400 shrink-0 mt-1" size={20} />
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">Resumen Ejecutivo</h3>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      {GLOBAL_EVALUATION.summary}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Info className="text-emerald-400 shrink-0 mt-1" size={20} />
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">Observaciones Finales</h3>
                    <p className="text-slate-300 text-sm leading-relaxed italic">
                      {GLOBAL_EVALUATION.observations}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Grid Content */}
        <main>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {PROGRAM_DATA.map((section) => (
                  <SectionCard key={section.id} data={section} />
              ))}
          </div>
        </main>

        {/* Legend / Footer */}
        <footer className="mt-12 pb-8 overflow-hidden">
          <div className="flex flex-wrap items-center justify-end gap-6 text-sm bg-slate-900/80 p-4 rounded-full border border-slate-800 inline-flex float-right backdrop-blur">
              <span className="font-bold text-slate-400 uppercase tracking-widest text-xs">Leyenda de Notas:</span>
              <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.5)]"></div>
                  <span className="text-slate-300">9-10 (Excelente)</span>
              </div>
              <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]"></div>
                  <span className="text-slate-300">8-8.5 (Notable/Muy Bueno)</span>
              </div>
              <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-orange-400 shadow-[0_0_10px_rgba(251,146,60,0.5)]"></div>
                  <span className="text-slate-300">&lt;8 (Mejorable/Variable)</span>
              </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
