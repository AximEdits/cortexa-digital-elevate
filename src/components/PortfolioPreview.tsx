import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, ExternalLink } from "lucide-react";

const PortfolioPreview = () => {
  const projects = [
    {
      title: "TechStart Rebrand",
      category: "Branding & Identity",
      description: "Complete brand transformation for a B2B SaaS startup, resulting in 300% increase in lead generation.",
      image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=800&q=80",
      metrics: { metric: "Lead Gen", value: "+300%" }
    },
    {
      title: "EcoCommerce Platform",
      category: "Web Development",
      description: "Custom e-commerce platform built for sustainable fashion brand with integrated sustainability tracking.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      metrics: { metric: "Conversion", value: "+150%" }
    },
    {
      title: "FinanceForward Campaign",
      category: "Digital Marketing",
      description: "Multi-channel marketing campaign for fintech startup driving qualified leads and brand awareness.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      metrics: { metric: "ROAS", value: "4.2x" }
    },
    {
      title: "HealthTech Mobile App",
      category: "UX/UI Design",
      description: "User-centered design for healthcare mobile app serving 50K+ active users with 4.8 star rating.",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?auto=format&fit=crop&w=800&q=80",
      metrics: { metric: "User Rating", value: "4.8★" }
    }
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Work That Drives Results
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Every project is a partnership. We don't just deliver campaigns—we build 
            relationships and create success stories that speak for themselves.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {projects.map((project, index) => (
            <Card 
              key={project.title} 
              className="group overflow-hidden border-border bg-card hover:bg-card-hover hover-lift"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="aspect-video overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-foreground">{project.metrics.value}</div>
                    <div className="text-xs text-muted-foreground">{project.metrics.metric}</div>
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>
                <Button variant="ghost" className="group p-0 h-auto text-primary hover:text-primary-hover">
                  View Case Study
                  <ExternalLink className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="outline" size="lg" className="group">
              View Full Portfolio
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button variant="hero" size="lg" className="group">
              Start Your Project Today
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioPreview;