import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone, MapPin } from "lucide-react";


const PHONE = "(323) 345-3333"
const DOMAIN = "vineautobody"
const EMAIL = `info@${DOMAIN}.com`
const LOCATION = "5208 W Sunset Blvd Los Angeles, CA 90027"
const STNUMBER = "123"
const STREET = "this street"
const CITY = "Los Angeles"
const STATE = "CA"
const ZIP = 90028
// const LOCATION = `${STNUMBER} ${STREET}, ${CITY}, ${STATE} ${ZIP}`

const Contact = () => {
  return (
    <section className="py-24 bg-secondary/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-['Rajdhani'] text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Get In Touch
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Schedule a consultation or request a quote for your exotic vehicle
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <Card className="border-border">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-gradient-accent flex items-center justify-center mb-4">
                <Phone className="w-6 h-6 text-accent-foreground" />
              </div>
              <CardTitle>Phone</CardTitle>
              <CardDescription>{PHONE}</CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-border">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-gradient-accent flex items-center justify-center mb-4">
                <Mail className="w-6 h-6 text-accent-foreground" />
              </div>
              <CardTitle>Email</CardTitle>
              <CardDescription>{EMAIL}</CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-border">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-gradient-accent flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6 text-accent-foreground" />
              </div>
              <CardTitle>Location</CardTitle>
              <CardDescription>{LOCATION}</CardDescription>
            </CardHeader>
          </Card>
        </div>

        <Card className="max-w-2xl mx-auto mt-12 border-border">
          <CardHeader>
            <CardTitle className="text-2xl font-['Rajdhani']">Request a Quote</CardTitle>
            <CardDescription>Fill out the form below and we'll get back to you within 24 hours</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input placeholder="Your Name" />
                <Input placeholder="Phone Number" type="tel" />
              </div>
              <Input placeholder="Email Address" type="email" />
              <Input placeholder="Vehicle Make & Model" />
              <Textarea placeholder="Describe the work needed..." rows={5} />
              <Button className="w-full" size="lg">
                Submit Request
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Contact;
