import { useNavigate, useParams } from "react-router-dom";
import { categoryData, specialTourData, maharashtraCities, type Location } from "@/data/locations";
import { MapPin, Clock, ArrowLeft } from "lucide-react";

const LocationDetail = () => {
  const { category, locationId, subCategory } = useParams();
  const navigate = useNavigate();

  let location: Location | undefined;
  let backPath = `/explore/${category}`;

  if (category === "special-tour" && subCategory) {
    const tour = specialTourData.find((s) => s.id === subCategory);
    location = tour?.locations.find((l) => l.id === locationId);
    backPath = `/explore/special-tour/${subCategory}`;
  } else {
    const locations = categoryData[category || ""] || [];
    location = locations.find((l) => l.id === locationId);
  }

  if (!location) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-3xl font-heading text-foreground mb-4">Location Not Found</h1>
          <button onClick={() => navigate("/explore")} className="text-primary font-body hover:underline">← Back to Explore</button>
        </div>
      </div>
    );
  }

  const handleCitySelect = (city: string) => {
    if (category === "special-tour" && subCategory) {
      navigate(`/explore/special-tour/${subCategory}/${locationId}/travel?from=${encodeURIComponent(city)}`);
    } else {
      navigate(`/explore/${category}/${locationId}/travel?from=${encodeURIComponent(city)}`);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card/50 border-b border-border/50 px-6 py-4">
        <button
          onClick={() => navigate(backPath)}
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-body text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left: Information */}
          <div className="animate-fade-up">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-gradient-gold mb-6">
              {location.name}
            </h1>

            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-heading font-semibold text-foreground mb-3">About</h2>
                <p className="text-foreground/80 font-body text-sm leading-relaxed">
                  {location.description}
                </p>
              </div>

              <div>
                <h2 className="text-xl font-heading font-semibold text-foreground mb-3">History</h2>
                <p className="text-foreground/80 font-body text-sm leading-relaxed">
                  {location.history}
                </p>
              </div>

              {location.story && (
                <div>
                  <h2 className="text-xl font-heading font-semibold text-foreground mb-3">The Story</h2>
                  <p className="text-foreground/80 font-body text-sm leading-relaxed italic">
                    {location.story}
                  </p>
                </div>
              )}

              {/* Nearby Places */}
              <div>
                <h2 className="text-xl font-heading font-semibold text-foreground mb-3 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  Nearby Places (within 100 km)
                </h2>
                <ul className="space-y-2">
                  {location.nearbyPlaces.map((place) => (
                    <li key={place} className="flex items-center gap-2 text-foreground/70 font-body text-sm">
                      <Clock className="w-3 h-3 text-primary/70" />
                      {place}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right: Image */}
          <div className="animate-scale-in">
            <div className="sticky top-10">
              <div className="rounded-2xl overflow-hidden border border-border/50 shadow-2xl shadow-primary/10">
                <img
                  src={location.image}
                  alt={location.name}
                  className="w-full aspect-[4/3] object-cover"
                  width={800}
                  height={600}
                />
              </div>
            </div>
          </div>
        </div>

        {/* From where are you travelling? */}
        <div className="mt-16 border-t border-border/50 pt-10">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-gradient-gold mb-2">
            From Where Are You Travelling?
          </h2>
          <p className="text-muted-foreground font-body mb-8">
            Select your starting city to get transport options
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {maharashtraCities.map((city) => (
              <button
                key={city}
                onClick={() => handleCitySelect(city)}
                className="bg-card/60 backdrop-blur-sm border border-border/50 rounded-lg px-4 py-3 text-sm font-body text-foreground hover:border-primary/50 hover:bg-card/80 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:shadow-primary/10"
              >
                {city}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationDetail;
