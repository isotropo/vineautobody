import { Badge } from "@/components/ui/badge";

const BUSINESS_NAME = "Vine Auto Body"
const SHORT_NAME="Vine"

const About = () => {
  return (
    <section className="py-24 bg-secondary/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge className="mb-4 bg-accent text-accent-foreground">About Us</Badge>
            <h2 className="font-['Rajdhani'] text-4xl sm:text-5xl font-bold text-foreground mb-6">
              Precision Craftsmanship for Performance Vehicles
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                With over 20 years of experience in exotic and sports car restoration, {BUSINESS_NAME} has become Southern California's trusted name in high-performance vehicle repair.
              </p>
              <p>
                Our team of certified technicians combines traditional craftsmanship with cutting-edge 
                technology to restore your vehicle to factory specifications—or better.
              </p>
              <p>
                We work with all major exotic brands including Ferrari, Lamborghini, Porsche, McLaren, 
                Aston Martin, BMW, Mercedes, Audi, and more. Every project receives the meticulous attention it deserves.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-6 mt-10">
              <div className="text-center">
                <div className="text-4xl font-['Rajdhani'] font-bold text-accent mb-1">20+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-['Rajdhani'] font-bold text-accent mb-1">500+</div>
                <div className="text-sm text-muted-foreground">Cars Restored</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-['Rajdhani'] font-bold text-accent mb-1">100%</div>
                <div className="text-sm text-muted-foreground">Satisfaction</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-lg overflow-hidden shadow-2xl">
              <div className="w-full h-full bg-gradient-hero flex items-center justify-center">
                <div className="text-center text-primary-foreground p-8">
                  <div className="text-6xl font-['Rajdhani'] font-bold mb-2">{SHORT_NAME}</div>
                  <div className="text-2xl tracking-widest">AUTO BODY</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
