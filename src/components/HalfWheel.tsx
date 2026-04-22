import { useState, useCallback, useRef, useEffect } from "react";

interface WheelItem {
  id: string;
  name: string;
  image: string;
}

interface HalfWheelProps {
  items: WheelItem[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}

const HalfWheel = ({ items, selectedIndex, onSelect }: HalfWheelProps) => {
  const wheelRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState(0);
  const itemCount = items.length;

  const arcPerItem = 360 / Math.max(itemCount, 1);

  useEffect(() => {
    setRotation(-selectedIndex * arcPerItem);
  }, [selectedIndex, arcPerItem]);

  const lastScrollTime = useRef(0);

  useEffect(() => {
    const el = wheelRef.current;
    if (!el) return;

    const handleWheelNative = (e: WheelEvent) => {
      e.preventDefault();
      const now = Date.now();
      // Throttle to prevent too-fast scrolling
      if (now - lastScrollTime.current < 200) return;
      lastScrollTime.current = now;

      const direction = e.deltaY > 0 ? 1 : -1;
      const newIndex = ((selectedIndex + direction) % itemCount + itemCount) % itemCount;
      onSelect(newIndex);
    };

    el.addEventListener("wheel", handleWheelNative, { passive: false });
    return () => el.removeEventListener("wheel", handleWheelNative);
  }, [selectedIndex, itemCount, onSelect]);

  const radius = 420;
  const circleSelected = 110;
  const circleNormal = 85;

  return (
    <div
      ref={wheelRef}
      className="relative w-[460px] h-[750px] md:w-[520px] md:h-[850px] lg:w-[560px] lg:h-[900px] overflow-hidden"
      onWheel={handleWheel}
    >
      {/* Wheel container - center anchored off-screen right, left half visible */}
      <div
        className="absolute right-0 top-1/2 origin-center transition-transform duration-500 ease-out"
        style={{
          width: `${radius * 2}px`,
          height: `${radius * 2}px`,
          transform: `translate(50%, -50%) rotate(${rotation}deg)`,
        }}
      >
        {/* Wheel circle border */}
        <div
          className="absolute inset-0 rounded-full border-2 border-primary/30"
          style={{ width: `${radius * 2}px`, height: `${radius * 2}px` }}
        />

        {/* Items on circumference */}
        {items.map((item, i) => {
          const angle = i * arcPerItem + 180;
          const rad = (angle * Math.PI) / 180;
          const x = radius + radius * 0.82 * Math.cos(rad);
          const y = radius + radius * 0.82 * Math.sin(rad);
          const isSelected = i === selectedIndex;
          const circleSize = isSelected ? circleSelected : circleNormal;

          return (
            <button
              key={item.id}
              className={`absolute transition-all duration-500 rounded-full overflow-hidden border-2 ${
                isSelected
                  ? "border-primary shadow-lg shadow-primary/40 scale-110 z-10"
                  : "border-border/50 opacity-70 hover:opacity-100"
              }`}
              style={{
                width: `${circleSize}px`,
                height: `${circleSize}px`,
                left: `${x}px`,
                top: `${y}px`,
                transform: `translate(-50%, -50%) rotate(${-rotation}deg)`,
              }}
              onClick={() => onSelect(i)}
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
                loading="lazy"
                width={circleSize}
                height={circleSize}
              />
            </button>
          );
        })}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted-foreground animate-pulse">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>
        <span className="text-xs font-body">Scroll to explore</span>
      </div>
    </div>
  );
};

export default HalfWheel;
