import { useState } from "react";
import before1 from "@/assets/before-1.jpg";
import after1 from "@/assets/after-1.jpg";
import before2 from "@/assets/before-2.jpg";
import after2 from "@/assets/after-2.jpg";
import before3 from "@/assets/before-3.jpg";
import after3 from "@/assets/after-3.jpg";

interface ComparisonItem {
  before: string;
  after: string;
  title: string;
  description: string;
}

const BeforeAfter = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const comparisons: ComparisonItem[] = [
    {
      before: before1,
      after: after1,
      title: "Front Bumper Restoration",
      description: "Complete front-end damage repair with paint matching",
    },
    {
      before: before2,
      after: after2,
      title: "Side Panel Perfection",
      description: "Dent removal and seamless paint restoration",
    },
    {
      before: before3,
      after: after3,
      title: "Rear Bumper Reconstruction",
      description: "Full rear-end repair with precision bodywork",
    },
  ];

  const handleMouseDown = () => {
    setIsDragging(true);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));

    setSliderPosition(percent);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.touches[0].clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));

    setSliderPosition(percent);
  };

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-['Rajdhani'] text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Before & After Transformations
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See the precision and quality of our exotic car repair work
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Main Comparison Slider */}
          <div
            className="relative w-full aspect-video rounded-lg overflow-hidden select-none mb-8 shadow-glow"
            onMouseMove={handleMouseMove}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchMove={handleTouchMove}
            onTouchStart={() => setIsDragging(true)}
            onTouchEnd={handleMouseUp}
          >
            {/* After Image (Background) */}
            <div className="absolute inset-0">
              <img
                src={comparisons[activeIndex].after}
                alt={`${comparisons[activeIndex].title} - After repair`}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 right-4 bg-accent text-accent-foreground px-4 py-2 rounded-lg font-semibold">
                After
              </div>
            </div>

            {/* Before Image (Overlay with clip) */}
            <div
              className="absolute inset-0 transition-all duration-100 ease-out"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <img
                src={comparisons[activeIndex].before}
                alt={`${comparisons[activeIndex].title} - Before repair`}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 bg-destructive text-destructive-foreground px-4 py-2 rounded-lg font-semibold">
                Before
              </div>
            </div>

            {/* Slider Handle */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-background cursor-ew-resize"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-background rounded-full shadow-glow flex items-center justify-center border-2 border-accent">
                <div className="flex gap-1">
                  <div className="w-0.5 h-6 bg-accent" />
                  <div className="w-0.5 h-6 bg-accent" />
                </div>
              </div>
            </div>
          </div>

          {/* Active Comparison Info */}
          <div className="text-center mb-8 animate-fade-in">
            <h3 className="font-['Rajdhani'] text-2xl font-bold text-foreground mb-2">
              {comparisons[activeIndex].title}
            </h3>
            <p className="text-muted-foreground">
              {comparisons[activeIndex].description}
            </p>
          </div>

          {/* Thumbnail Navigation */}
          <div className="grid grid-cols-3 gap-4">
            {comparisons.map((comparison, index) => (
              <button
                key={index}
                onClick={() => {
                  setActiveIndex(index);
                  setSliderPosition(50);
                }}
                className={`relative aspect-video rounded-lg overflow-hidden transition-all duration-300 ${
                  activeIndex === index
                    ? "ring-4 ring-accent scale-105"
                    : "hover:scale-105 opacity-70 hover:opacity-100"
                }`}
              >
                <img
                  src={comparison.after}
                  alt={comparison.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex items-end p-3">
                  <span className="text-primary-foreground text-sm font-semibold">
                    {comparison.title}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;
