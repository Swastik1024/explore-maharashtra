import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { categoryData, specialTourData, getTransportOptions, type Location } from "@/data/locations";
import { Bus, Plane, Train, ArrowLeft, Clock, Hash } from "lucide-react";

const modeIcons: Record<string, typeof Bus> = {
  Bus: Bus,
  Train: Train,
  Flight: Plane,
};

const TravelOptions = () => {
  const { category, locationId, subCategory } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const fromCity = searchParams.get("from") || "Mumbai";

  let location: Location | undefined;
  let backPath: string;

  if (category === "special-tour" && subCategory) {
    const tour = specialTourData.find((s) => s.id === subCategory);
    location = tour?.locations.find((l) => l.id === locationId);
    backPath = `/explore/special-tour/${subCategory}/${locationId}`;
  } else {
    location = (categoryData[category || ""] || []).find((l) => l.id === locationId);
    backPath = `/explore/${category}/${locationId}`;
  }

  if (!location) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <h1 className="text-2xl font-heading text-foreground">Not Found</h1>
      </div>
    );
  }

  const transportOptions = getTransportOptions(location.name);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card/50 border-b border-border/50 px-6 py-4">
        <button
          onClick={() => navigate(backPath)}
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-body text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to {location.name}
        </button>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="text-center mb-10 animate-fade-up">
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-gradient-gold mb-3">
            Ways to Reach {location.name}
          </h1>
          <p className="text-foreground/70 font-body text-lg">
            From <span className="text-primary font-semibold">{fromCity}</span>
          </p>
        </div>

        <div className="space-y-8">
          {transportOptions.map((option, i) => {
            const Icon = modeIcons[option.mode] || Bus;
            const relevantRoutes = option.routes.filter(
              (r) => r.from.toLowerCase().includes(fromCity.toLowerCase()) || true
            );

            return (
              <div
                key={option.mode}
                className="bg-card/60 backdrop-blur-md border border-border/50 rounded-xl overflow-hidden animate-fade-up"
                style={{ animationDelay: `${i * 150}ms`, animationFillMode: "backwards" }}
              >
                <div className="flex items-center gap-3 px-6 py-4 bg-primary/10 border-b border-border/30">
                  <Icon className="w-6 h-6 text-primary" />
                  <h2 className="text-xl font-heading font-semibold text-foreground">
                    Via {option.mode}
                  </h2>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm font-body">
                    <thead>
                      <tr className="border-b border-border/30">
                        <th className="text-left px-6 py-3 text-muted-foreground font-medium">From</th>
                        <th className="text-left px-6 py-3 text-muted-foreground font-medium flex items-center gap-1">
                          <Hash className="w-3 h-3" /> Code
                        </th>
                        <th className="text-left px-6 py-3 text-muted-foreground font-medium flex items-center gap-1">
                          <Clock className="w-3 h-3" /> Schedule
                        </th>
                        <th className="text-left px-6 py-3 text-muted-foreground font-medium">Duration</th>
                      </tr>
                    </thead>
                    <tbody>
                      {relevantRoutes.map((route, j) => (
                        <tr
                          key={j}
                          className={`border-b border-border/20 ${
                            route.from.toLowerCase().includes(fromCity.toLowerCase())
                              ? "bg-primary/5"
                              : ""
                          }`}
                        >
                          <td className="px-6 py-3 text-foreground">{route.from}</td>
                          <td className="px-6 py-3 text-primary font-mono font-semibold">{route.code}</td>
                          <td className="px-6 py-3 text-foreground/80">{route.schedule}</td>
                          <td className="px-6 py-3 text-foreground/80">{route.duration}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TravelOptions;
