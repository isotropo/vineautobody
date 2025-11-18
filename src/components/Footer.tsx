const COMPANY = "Vine Auto Body"
const businessHours = {
  open: "8:00am",
  close: "5:00pm",
  weekdays: "Monday - Friday",
  weekends_hours: "Saturday 9:00am - 1:00pm\nSunday Closed"
};


const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-['Rajdhani'] text-2xl font-bold mb-4"> {COMPANY}</h3>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Southern California's premier exotic and sports car auto body specialists. 
              Excellence in every detail.
            </p>
          </div>
          
          <div>
            <h4 className="font-['Rajdhani'] text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><a href="#services" className="hover:text-accent transition-colors">Services</a></li>
              <li><a href="#about" className="hover:text-accent transition-colors">About Us</a></li>
              <li><a href="#gallery" className="hover:text-accent transition-colors">Gallery</a></li>
              <li><a href="#contact" className="hover:text-accent transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-['Rajdhani'] text-lg font-bold mb-4">Business Hours</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>{businessHours.weekdays} {businessHours.open} to {businessHours.close}</li>
              <li>{businessHours.weekends_hours}</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} {COMPANY}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
