import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { specialTourData } from "@/data/locations";
import HalfWheel from "@/components/HalfWheel";
import gatewayIndia from "@/assets/gateway-india.jpg";

const SpecialTourCategory = () => {
  const { subCategory } = useParams<{ subCategory: string }>();
  const navigate = useNavigate();
  const [selectedIndex, setSelectedIndex] = useState(0);

  const tourData = specialTourData.find((s) => s.id === subCategory);
  if (!tourData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-3xl font-heading text-foreground mb-4">Not Found</h1>
          <button onClick={() => navigate("/explore/special-tour")} className="text-primary font-body hover:underline">← Back</button>
        </div>
      </div>
    );
  }

  const locations = tourData.locations;
  const selected = locations[selectedIndex];

  return (
    <div className="relative min-h-screen overflow-hidden">
      <img src={gatewayIndia} alt="Background" className="fixed inset-0 w-full h-full object-cover" width={1920} height={1080} />
      <div className="fixed inset-0 bg-background/90" />
      <div className="relative z-10 min-h-screen flex flex-col">
        <header className="pt-6 pb-2 px-6">
          <button onClick={() => navigate("/explore/special-tour")} className="text-muted-foreground hover:text-primary transition-colors font-body text-sm tracking-wider uppercase mb-2 inline-block">
            ← Back to Special Tours
          </button>
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-gradient-gold text-center">
            {tourData.name}
          </h1>
        </header>

        <main className="flex-1 flex items-center">
          <div className="flex w-full items-center">
            {/* Left: Half Wheel */}
            <div className="flex-shrink-0">
              <HalfWheel
                items={locations.map((l) => ({ id: l.id, name: l.name, image: l.image }))}
                selectedIndex={selectedIndex}
                onSelect={setSelectedIndex}
              />
            </div>

            {/* Right: Info */}
            <div className="flex-1 px-8 md:px-16 max-w-xl">
              <div className="animate-fade-up" key={selected.id}>
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-gradient-gold mb-4">
                  {selected.name}
                </h2>
                <p className="text-foreground/80 font-body text-sm leading-relaxed mb-6 line-clamp-4">
                  {selected.description.substring(0, 200)}...
                </p>
                <button
                  onClick={() => navigate(`/explore/special-tour/${subCategory}/${selected.id}`)}
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-body font-semibold px-8 py-3 rounded-lg hover:brightness-110 transition-all duration-300 shadow-lg shadow-primary/30"
                >
                  Learn More
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default SpecialTourCategory;
