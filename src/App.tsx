import { StarryBackground } from './components/StarryBackground';
import { LumiMascot } from './components/LumiMascot';

function App() {
  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between items-center px-6 py-12 md:py-16 text-center select-none overflow-hidden font-body">
      {/* 1. Starry Sky Background */}
      <StarryBackground />

      {/* Main Container with max-width for mobile-first layout */}
      <div className="flex-1 w-full max-w-md flex flex-col justify-between items-center z-10">
        
        {/* Top Space / Mascot Area */}
        <div className="flex flex-col items-center mt-6 md:mt-10">
          <LumiMascot />
        </div>

        {/* Branding & Taglines Area */}
        <div className="flex flex-col items-center my-6 md:my-8 px-2">
          {/* Logo with Gradient */}
          <h1 className="text-5xl md:text-6xl font-title font-bold tracking-wide bg-gradient-to-b from-ivory to-royal-gold bg-clip-text text-transparent filter drop-shadow-[0_2px_8px_rgba(212,168,75,0.25)]">
            Lumio
          </h1>
          
          {/* Tagline Italic */}
          <p className="mt-4 text-xl md:text-2xl font-tagline italic text-gold-bright leading-relaxed">
            „Lumina cunoașterii pentru toată viața”
          </p>

          {/* Sub-tagline */}
          <p className="mt-4 text-sm md:text-base font-normal text-ivory/80 leading-relaxed max-w-[90%] font-body">
            Engleza care crește cu copilul tău. De la primele cuvinte la conversații avansate.
          </p>
        </div>

        {/* Buttons and Disclaimer Stack */}
        <div className="w-full flex flex-col items-center gap-4 mt-auto mb-4">
          {/* Main button: Începe gratuit */}
          <button 
            type="button"
            className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-royal-gold to-gold-bright text-midnight-blue font-semibold text-lg tracking-wide hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-[0_4px_20px_rgba(212,168,75,0.35)] cursor-pointer animate-glow-pulse font-body"
          >
            Începe gratuit
          </button>

          {/* Outline button: Am deja cont */}
          <button 
            type="button"
            className="w-full py-4 px-6 rounded-2xl border-2 border-royal-gold/60 text-royal-gold font-medium text-lg tracking-wide hover:bg-royal-gold/10 hover:border-royal-gold hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 cursor-pointer font-body"
          >
            Am deja cont
          </button>

          {/* Small details */}
          <span className="mt-3 text-xs tracking-wider text-ivory/50 font-normal">
            Fără card · 7 zile gratuit · 3-99 ani
          </span>
        </div>

      </div>
    </div>
  );
}

export default App;
