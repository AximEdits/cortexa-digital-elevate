import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Twitter, 
  Instagram, 
  Facebook,
  ArrowRight 
} from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const services = [
    "Brand Strategy",
    "Web Development", 
    "SEO & SEM",
    "Social Media Marketing",
    "Content Marketing",
    "Analytics & CRO"
  ];

  const company = [
    "About Us",
    "Portfolio", 
    "Careers",
    "Blog",
    "Contact",
    "Privacy Policy"
  ];

  return (
    <footer className="bg-charcoal text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand & Contact */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <img 
                src="/lovable-uploads/7ecf96e9-c6b0-418b-9d3c-549562cc2cfc.png" 
                alt="Cortexa Digital Logo" 
                className="h-8 w-8"
              />
              <span className="text-xl font-bold">Cortexa Digital</span>
            </div>
            <p className="text-slate-light mb-6 leading-relaxed">
              Strategic. Creative. Digital. We help ambitious brands scale through 
              creativity, data, and technology.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center text-slate-light">
                <Mail className="h-4 w-4 mr-3" />
                <span>hello@cortexadigital.com</span>
              </div>
              <div className="flex items-center text-slate-light">
                <Phone className="h-4 w-4 mr-3" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center text-slate-light">
                <MapPin className="h-4 w-4 mr-3" />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Services</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <Link 
                    to="/services" 
                    className="text-slate-light hover:text-white transition-colors"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Company</h3>
            <ul className="space-y-3">
              {company.map((item) => (
                <li key={item}>
                  <Link 
                    to={`/${item.toLowerCase().replace(' ', '-')}`}
                    className="text-slate-light hover:text-white transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Stay Updated</h3>
            <p className="text-slate-light mb-4">
              Get the latest marketing insights and industry trends delivered to your inbox.
            </p>
            <div className="space-y-3">
              <Input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-slate/20 border-slate/30 text-white placeholder:text-slate-light"
              />
              <Button variant="hero" className="w-full group">
                Subscribe
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="py-8 border-t border-slate/30 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-light text-sm mb-4 md:mb-0">
            © 2024 Cortexa Digital. All rights reserved.
          </p>
          
          <div className="flex space-x-4">
            <a 
              href="#" 
              className="text-slate-light hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a 
              href="#" 
              className="text-slate-light hover:text-white transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="h-5 w-5" />
            </a>
            <a 
              href="#" 
              className="text-slate-light hover:text-white transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a 
              href="#" 
              className="text-slate-light hover:text-white transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;