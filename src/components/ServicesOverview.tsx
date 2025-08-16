import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Paintbrush2, 
  Monitor, 
  SearchCheck, 
  MessageCircle, 
  Edit3, 
  TrendingUp,
  ArrowRight 
} from "lucide-react";

const ServicesOverview = () => {
  const services = [
    {
      icon: Paintbrush2,
      title: "Branding & Creative",
      description: "Strategic brand positioning, visual identity design, and creative content that resonates with your audience.",
      features: ["Brand Strategy", "Logo Design", "Visual Identity", "Creative Content"]
    },
    {
      icon: Monitor,
      title: "Web & Digital Development",
      description: "Custom websites, landing pages, and digital experiences built for performance and conversion.",
      features: ["Website Design", "Custom Development", "UX/UI Design", "Maintenance & Support"]
    },
    {
      icon: SearchCheck,
      title: "Search & Visibility",
      description: "Comprehensive SEO strategies and paid advertising to maximize your online visibility and reach.",
      features: ["Technical SEO", "Link Building", "Google Ads", "Local SEO"]
    },
    {
      icon: MessageCircle,
      title: "Social Media Marketing",
      description: "Strategic social media management and advertising across all major platforms to build your community.",
      features: ["Social Strategy", "Content Creation", "Paid Advertising", "Influencer Marketing"]
    },
    {
      icon: Edit3,
      title: "Content & Communications",
      description: "Compelling content marketing and copywriting that tells your brand story and drives engagement.",
      features: ["Content Marketing", "Copywriting", "Email Campaigns", "Video Marketing"]
    },
    {
      icon: TrendingUp,
      title: "Analytics & Conversion",
      description: "Data-driven optimization and conversion strategies to maximize your marketing ROI and performance.",
      features: ["CRO", "Web Analytics", "A/B Testing", "Marketing Automation"]
    }
  ];

  return (
    <section className="py-24 bg-gradient-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Comprehensive Digital Solutions That Deliver Results
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From brand strategy to performance marketing, we provide everything you need 
            to grow, scale, and succeed in the digital era.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card 
                key={service.title} 
                className="group hover-lift border-border bg-card hover:bg-card-hover transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-all duration-300">
                    <IconComponent className="h-8 w-8 text-primary" strokeWidth={1.5} />
                  </div>
                  <CardTitle className="text-xl font-bold">{service.title}</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature) => (
                      <li key={feature} className="text-sm text-muted-foreground flex items-center">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button variant="ghost" className="group p-0 h-auto text-primary hover:text-primary-hover">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-16">
          <Button variant="hero" size="lg">
            View All Services
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;