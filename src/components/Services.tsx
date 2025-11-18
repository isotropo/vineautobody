import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Wrench, Sparkles, Shield, Zap } from "lucide-react";

const services = [
  {
    icon: Wrench,
    title: "Collision Repair",
    description: "Expert collision repair using factory-spec procedures for exotic and sports cars. Frame straightening and structural restoration.",
  },
  {
    icon: Sparkles,
    title: "Paint & Refinishing",
    description: "Custom paint matching and application. Ceramic coating and paint protection film installation for premium finishes.",
  },
  {
    icon: Shield,
    title: "Carbon Fiber Repair",
    description: "Specialized carbon fiber body panel repair and replacement. Maintaining structural integrity and aesthetics.",
  },
  {
    icon: Zap,
    title: "Performance Upgrades",
    description: "Aerodynamic body kit installation, custom fabrication, and performance-oriented modifications for track and street.",
  },
];

const Services = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-['Rajdhani'] text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Specialized Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive auto body solutions tailored for exotic and high-performance vehicles
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="border-border hover:border-accent transition-colors group">
              <CardHeader>
                <div className="w-14 h-14 rounded-lg bg-gradient-accent flex items-center justify-center mb-4 group-hover:shadow-glow transition-shadow">
                  <service.icon className="w-7 h-7 text-accent-foreground" />
                </div>
                <CardTitle className="text-xl font-['Rajdhani'] font-bold">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
