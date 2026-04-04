import { useNavigate } from "react-router-dom";
import sahyadriHero from "@/assets/sahyadri-hero.jpg";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <img
        src={sahyadriHero}
        alt="Sahyadri Hills Maharashtra"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      {/* Overlay */}
      <div className="absolute inset-0 hero-overlay" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl animate-fade-up">
        <p className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-4">
          Explore the Land of the Marathas
        </p>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-gradient-gold leading-tight mb-6">
          Welcome to Maharashtra
        </h1>
        <p className="text-foreground/80 font-body text-lg md:text-xl mb-10 max-w-xl mx-auto">
          Discover ancient forts, sacred temples, pristine beaches, and the vibrant culture of India's heartland.
        </p>
        <button
          onClick={() => navigate("/explore")}
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-body font-semibold text-lg px-10 py-4 rounded-lg hover:brightness-110 transition-all duration-300 shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5"
        >
          Start Now
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </button>

        {/* Contributors */}
        <div className="mt-16 pt-8 border-t border-border/30">
          <p className="text-muted-foreground font-body text-xs tracking-widest uppercase mb-4">Contributors</p>
          <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
            {[
              { name: "Swastik Phapale", prn: "125B1F212" },
              { name: "Pratik Phapale", prn: "125B1F210" },
              { name: "Swapnil Jadhav", prn: "125B1F211" },
              { name: "Sarthak Gandhi", prn: "125B1F201" },
            ].map((c) => (
              <div key={c.prn} className="bg-card/40 backdrop-blur-sm border border-border/30 rounded-lg px-4 py-2.5">
                <p className="text-foreground/90 font-body text-sm font-semibold">{c.name}</p>
                <p className="text-muted-foreground font-body text-xs">PRN: {c.prn}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
