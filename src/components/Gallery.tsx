import detail1 from "@/assets/detail-1.jpg";
import detail2 from "@/assets/detail-2.jpg";
import detail3 from "@/assets/detail-3.jpg";

const Gallery = () => {
  const images = [
    { src: detail1, alt: "Exotic sports car premium bodywork detail" },
    { src: detail2, alt: "Professional auto body shop workspace" },
    { src: detail3, alt: "Luxury sports car wheel and brake system" },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-['Rajdhani'] text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Our Craftsmanship
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Every detail matters when working with high-performance vehicles
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div 
              key={index} 
              className="relative aspect-square overflow-hidden rounded-lg group cursor-pointer"
            >
              <img 
                src={image.src} 
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
