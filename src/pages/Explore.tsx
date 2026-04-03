import { useNavigate } from "react-router-dom";
import { Landmark, Church, Waves, TreePine, Compass, Star } from "lucide-react";
import gatewayIndia from "@/assets/gateway-india.jpg";

const categories = [
  { title: "Heritage", icon: Landmark, description: "Explore ancient forts and UNESCO World Heritage sites" },
  { title: "Religion", icon: Church, description: "Visit sacred temples, mosques, and spiritual landmarks" },
  { title: "Coastal", icon: Waves, description: "Discover stunning beaches along the Konkan coast" },
  { title: "Wildlife", icon: TreePine, description: "Experience diverse wildlife sanctuaries and national parks" },
  { title: "Special Tour", icon: Star, description: "Curated experiences showcasing the best of Maharashtra" },
  { title: "Adventure", icon: Compass, description: "Trekking, rafting, and thrilling outdoor activities" },
];

const Explore = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Image */}
      <img
        src={gatewayIndia}
        alt="Gateway of India Mumbai"
        className="fixed inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      {/* Overlay */}
      <div className="fixed inset-0 bg-background/85" />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="pt-8 pb-4 px-6 text-center">
          <button
            onClick={() => navigate("/")}
            className="text-muted-foreground hover:text-primary transition-colors font-body text-sm tracking-wider uppercase mb-4 inline-block"
          >
            ← Back to Home
          </button>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-gradient-gold mb-3">
            Choose Your Journey
          </h1>
          <p className="text-foreground/70 font-body text-lg max-w-lg mx-auto">
            Select a category to explore the wonders of Maharashtra
          </p>
        </header>

        {/* Cards Grid */}
        <main className="flex-1 flex items-center justify-center px-6 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl w-full">
            {categories.map((cat, i) => (
              <button
                key={cat.title}
                onClick={() => navigate(`/explore/${cat.title.toLowerCase().replace(" ", "-")}`)}
                className="group relative bg-card/60 backdrop-blur-md border border-border/50 rounded-xl p-8 text-left transition-all duration-300 hover:border-primary/50 hover:bg-card/80 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 animate-scale-in"
                style={{ animationDelay: `${i * 100}ms`, animationFillMode: "backwards" }}
              >
                <div className="card-glow absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative z-10">
                  <cat.icon className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <h2 className="text-xl font-heading font-semibold text-foreground mb-2">
                    {cat.title}
                  </h2>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Explore;
