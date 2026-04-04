import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { categoryData, specialTourData } from "@/data/locations";
import HalfWheel from "@/components/HalfWheel";
import gatewayIndia from "@/assets/gateway-india.jpg";

const categoryTitles: Record<string, string> = {
  heritage: "Heritage Sites",
  religion: "Religious Places",
  coastal: "Coastal Destinations",
  wildlife: "Wildlife & Nature",
  "special-tour": "Special Tours",
  adventure: "Adventure Spots",
};

const CategoryPage = () => {
  const { category } = useParams<{ category: string }>();
  const navigate = useNavigate();
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Special tour has sub-categories
  if (category === "special-tour") {
    return (
      <div className="relative min-h-screen overflow-hidden">
        <img src={gatewayIndia} alt="Background" className="fixed inset-0 w-full h-full object-cover" width={1920} height={1080} />
        <div className="fixed inset-0 bg-background/90" />
        <div className="relative z-10 min-h-screen flex flex-col">
          <header className="pt-8 pb-4 px-6 text-center">
            <button onClick={() => navigate("/explore")} className="text-muted-foreground hover:text-primary transition-colors font-body text-sm tracking-wider uppercase mb-4 inline-block">
              ← Back to Explore
            </button>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-gradient-gold mb-3">Special Tours</h1>
            <p className="text-foreground/70 font-body text-lg max-w-lg mx-auto">Choose your spiritual journey</p>
          </header>
          <main className="flex-1 flex items-center justify-center px-6 py-10">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl w-full">
              {specialTourData.map((sub, i) => (
                <button
                  key={sub.id}
                  onClick={() => navigate(`/explore/special-tour/${sub.id}`)}
                  className="group relative bg-card/60 backdrop-blur-md border border-border/50 rounded-xl overflow-hidden transition-all duration-300 hover:border-primary/50 hover:bg-card/80 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 animate-scale-in"
                  style={{ animationDelay: `${i * 100}ms`, animationFillMode: "backwards" }}
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={sub.image} alt={sub.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" width={400} height={300} />
                  </div>
                  <div className="p-6">
                    <h2 className="text-xl font-heading font-semibold text-foreground mb-2">{sub.name}</h2>
                    <p className="text-muted-foreground font-body text-sm">{sub.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </main>
        </div>
      </div>
    );
  }

  const locations = categoryData[category || ""] || [];
  if (locations.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-3xl font-heading text-foreground mb-4">Coming Soon</h1>
          <button onClick={() => navigate("/explore")} className="text-primary font-body hover:underline">← Back to Explore</button>
        </div>
      </div>
    );
  }

  const selected = locations[selectedIndex];

  return (
    <div className="relative min-h-screen overflow-hidden">
      <img src={gatewayIndia} alt="Background" className="fixed inset-0 w-full h-full object-cover" width={1920} height={1080} />
      <div className="fixed inset-0 bg-background/90" />
      <div className="relative z-10 min-h-screen flex flex-col">
        <header className="pt-6 pb-2 px-6">
          <button onClick={() => navigate("/explore")} className="text-muted-foreground hover:text-primary transition-colors font-body text-sm tracking-wider uppercase mb-2 inline-block">
            ← Back to Explore
          </button>
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-gradient-gold text-center">
            {categoryTitles[category || ""] || "Explore"}
          </h1>
        </header>

        <main className="flex-1 flex items-center">
          <div className="flex w-full items-center">
            {/* Left: Selected location info */}
            <div className="flex-1 px-8 md:px-16 max-w-xl">
              <div className="animate-fade-up" key={selected.id}>
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-gradient-gold mb-4">
                  {selected.name}
                </h2>
                <p className="text-foreground/80 font-body text-sm leading-relaxed mb-6 line-clamp-4">
                  {selected.description.substring(0, 200)}...
                </p>
                <button
                  onClick={() => navigate(`/explore/${category}/${selected.id}`)}
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-body font-semibold px-8 py-3 rounded-lg hover:brightness-110 transition-all duration-300 shadow-lg shadow-primary/30"
                >
                  Explore {selected.name}
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </button>
              </div>
            </div>

            {/* Right: Half Wheel */}
            <div className="flex-shrink-0">
              <HalfWheel
                items={locations.map((l) => ({ id: l.id, name: l.name, image: l.image }))}
                selectedIndex={selectedIndex}
                onSelect={setSelectedIndex}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CategoryPage;
