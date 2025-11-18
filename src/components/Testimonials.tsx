import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const COMPANY = "Vine Auto Body"

const testimonials = [
  {
    name: "Michael Rodriguez",
    car: "Ferrari 488 GTB",
    rating: 5,
    text: "Absolutely phenomenal work on my Ferrari. The paint matching was perfect and you can't even tell where the damage was. True craftsmen!",
  },
  {
    name: "Sarah Chen",
    car: "Lamborghini Huracán",
    rating: 5,
    text: `${COMPANY} treated my Lamborghini with the care it deserves. Their attention to detail is unmatched. Highly recommended for exotic cars!`,
  },
  {
    name: "David Thompson",
    car: "Porsche 911 Turbo S",
    rating: 5,
    text: "Best auto body shop in SoCal for high-end vehicles. They understand the precision required for exotic cars. Will definitely return.",
  },
  {
    name: "Jessica Martinez",
    car: "Tesla Model S Plaid",
    rating: 5,
    text: "Incredible work on my Tesla. They handled the aluminum body panels expertly and completed the work faster than expected.",
  },
  {
    name: "Robert Kim",
    car: "Mercedes-AMG GT",
    rating: 5,
    text: "From the initial quote to the final delivery, everything was professional and transparent. My AMG GT looks brand new!",
  },
  {
    name: "Amanda White",
    car: "Range Rover Sport",
    rating: 5,
    text: `${COMPANY} went above and beyond. They fixed complex body damage on my Range Rover perfectly. Worth every penny!`,
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-['Rajdhani'] text-4xl md:text-5xl font-bold mb-4 bg-gradient-accent bg-clip-text text-transparent">
            Client Testimonials
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Don't just take our word for it - hear from exotic car owners who trust us with their prized vehicles
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-glow animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-racing-orange text-racing-orange"
                    />
                  ))}
                </div>
                
                <p className="text-foreground mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>
                
                <div className="border-t border-border/50 pt-4">
                  <p className="font-['Rajdhani'] font-bold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.car}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
