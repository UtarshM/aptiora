import React from "react";

// 1. NVIDIA Logo Component (Green Vortex and sleek wordmark)
export const NvidiaLogo: React.FC<{ className?: string }> = ({ className = "h-6 text-[#76B900]" }) => (
  <div className={`flex items-center gap-1.5 ${className}`}>
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current animate-pulse-slow shrink-0" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5c-3.04 0-5.5-2.46-5.5-5.5s2.46-5.5 5.5-5.5 5.5 2.46 5.5 5.5-2.46 5.5-5.5 5.5zm0-9.2C9.52 7.3 8 8.82 8 11s1.52 3.7 3.5 3.7 3.5-1.52 3.5-3.7-1.52-3.7-3.5-3.7zm0 5.4c-.94 0-1.7-.76-1.7-1.7s.76-1.7 1.7-1.7 1.7.76 1.7 1.7-.76 1.7-1.7 1.7z" />
    </svg>
    <span className="font-display font-black tracking-tighter text-xs text-slate-800">NVIDIA</span>
  </div>
);

// 2. STRIPE Logo Component (Royal Purple modern italicized wordmark)
export const StripeLogo: React.FC<{ className?: string }> = ({ className = "h-6 text-[#635BFF]" }) => (
  <div className={`flex items-center gap-1 shrink-0 ${className}`}>
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg">
      <path d="M13.97 4.54c0-.98.79-1.44 2.15-1.44 1.43 0 2.44.42 2.87.6l.24-2.11c-.55-.22-1.7-.59-3.23-.59-2.73 0-4.38 1.45-4.38 3.86 0 3.71 5.1 3.1 5.1 4.7 0 1.09-.94 1.54-2.43 1.54-1.6 0-2.82-.47-3.34-.73l-.26 2.19c.7.34 2.12.74 3.72.74 2.84 0 4.67-1.39 4.67-3.86.01-3.95-5.11-3.24-5.11-4.9z" />
    </svg>
    <span className="font-sans font-black italic tracking-tight text-xs text-[#635BFF]">stripe</span>
  </div>
);

// 3. GOOGLE CLOUD Logo Component (Blue/Red/Yellow cloud geometric pattern)
export const GoogleCloudLogo: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`flex items-center gap-1.5 shrink-0 ${className}`}>
    <div className="flex gap-0.5 items-center justify-center w-5 h-5">
      <svg viewBox="0 0 24 24" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" fill="#4285F4" />
      </svg>
    </div>
    <span className="font-display font-medium text-[11px] text-slate-700 tracking-tight">Google Cloud</span>
  </div>
);

// 4. META Logo Component (Modern blue infinity loop)
export const MetaLogo: React.FC<{ className?: string }> = ({ className = "h-5 text-[#0064E0]" }) => (
  <div className={`flex items-center gap-1 shrink-0 ${className}`}>
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-current stroke-[2.5]" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4Zm0 0c2 2.67 4 4 6 4a4 4 0 1 0 0-8c-2 0-4 1.33-6 4z" />
    </svg>
    <span className="font-sans font-extrabold tracking-tight text-xs text-slate-850">Meta</span>
  </div>
);

// 5. APEX SYSTEMS Logo Component (Bold slate-blue upward arrowhead design)
export const ApexSystemsLogo: React.FC<{ className?: string }> = ({ className = "text-[#1C3D5A]" }) => (
  <div className={`flex items-center gap-1 shrink-0 ${className}`}>
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L2 22h4.5l5.5-11 5.5 11H22L12 2zm0 6l3.5 7h-7L12 8z" />
    </svg>
    <span className="font-display font-black tracking-tight text-xs text-slate-900">APEX SYSTEMS</span>
  </div>
);

// 6. NEXUS CYBERSECURITY Logo Component (Teal lock/shield combination)
export const NexusCybersecurityLogo: React.FC<{ className?: string }> = ({ className = "text-[#0D9488]" }) => (
  <div className={`flex items-center gap-1.5 shrink-0 ${className}`}>
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-[2]" xmlns="http://www.w3.org/2000/svg">
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M12 11V7a4 4 0 0 0-8 0" />
      <circle cx="12" cy="16" r="1.5" className="fill-current" />
    </svg>
    <span className="font-mono text-[10.5px] font-black uppercase tracking-wider text-slate-800">NEXUS_SEC</span>
  </div>
);

// 7. SYNC TECHNOLOGIES Logo Component (Glowing orange wave)
export const SyncTechLogo: React.FC<{ className?: string }> = ({ className = "text-[#EB5757]" }) => (
  <div className={`flex items-center gap-1 shrink-0 ${className}`}>
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-[2.5] stroke-linecap-round" xmlns="http://www.w3.org/2000/svg">
      <path d="M17 12h-3l-2 5-3-9-2 4H3" />
      <circle cx="12" cy="12" r="9" />
    </svg>
    <span className="font-display font-bold text-xs text-slate-800 tracking-tight">SyncTech</span>
  </div>
);

// Comprehensive list helper for maps & carousels
export const ALL_PARTNER_LOGOS = [
  { id: "nvidia", component: NvidiaLogo, name: "NVIDIA" },
  { id: "stripe", component: StripeLogo, name: "Stripe" },
  { id: "google-cloud", component: GoogleCloudLogo, name: "Google Cloud" },
  { id: "meta", component: MetaLogo, name: "Meta" },
  { id: "apex", component: ApexSystemsLogo, name: "APEX Systems" },
  { id: "nexus", component: NexusCybersecurityLogo, name: "Nexus Cybersecurity" },
  { id: "sync-tech", component: SyncTechLogo, name: "Sync Technologies" }
];
