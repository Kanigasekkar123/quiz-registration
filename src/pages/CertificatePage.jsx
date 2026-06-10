import React from 'react';

export default function CertificatePage({ registration, onClose }) {
  return (
    <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 z-50">
      <div className="bg-white text-slate-900 border-8 border-double border-amber-600 max-w-2xl w-full p-10 md:p-14 rounded-lg relative text-center shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 bg-slate-100 border border-slate-300 hover:bg-slate-200 text-slate-700 px-3 py-1 rounded text-xs font-bold"
        >
          Close View
        </button>

        {/* Certificate Frame Layout */}
        <div className="text-amber-600 text-3xl md:text-4xl font-serif font-bold tracking-widest mb-2">
          CERTIFICATE OF PARTICIPATION
        </div>
        <div className="w-24 h-0.5 bg-amber-500 mx-auto mb-6"></div>
        
        <p className="italic text-slate-600 font-serif mb-6 text-sm md:text-base">This acknowledgment proudly certifies that</p>
        <h2 className="text-3xl md:text-4xl font-bold font-sans border-b-2 border-slate-200 pb-2 w-5/6 mx-auto mb-6 text-slate-900 tracking-wide">
          {registration.name}
        </h2>
        
        <p className="text-sm md:text-base leading-relaxed text-slate-700 max-w-md mx-auto mb-8 font-serif">
          from <span className="font-bold text-slate-900">{registration.college}</span> has successfully participated in the event <span className="font-bold text-cyan-800 font-sans">{registration.eventTitle}</span> run securely under the flag of CEG Quiz Portal.
        </p>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-12 border-t border-slate-100 pt-6 px-4">
          <div className="text-center sm:text-left">
            <div className="font-mono text-xs text-slate-400">{registration.qid}</div>
            <div className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Unique Ledger ID</div>
          </div>
          <div className="font-serif text-emerald-700 font-bold italic text-lg tracking-wider border border-emerald-200 bg-emerald-50 px-3 py-1 rounded-md">
            ✓ Verified Organizer
          </div>
        </div>
      </div>
    </div>
  );
}