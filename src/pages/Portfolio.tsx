import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Portfolio = () => {
  const projects = [
    {
      id: 1,
      title: "TechStart Complete Rebrand",
      category: "Branding & Identity",
      tags: ["Brand Strategy", "Visual Identity", "Website Design"],
      description: "Complete brand transformation for a B2B SaaS startup, including logo design, brand guidelines, and website redesign.",
      challenge: "Outdated brand identity wasn't resonating with enterprise clients",
      solution: "Developed sophisticated brand identity with modern design system",
      impact: "300% increase in qualified leads, 150% boost in enterprise inquiries",
      image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=800&q=80",
      metrics: [
        { label: "Lead Generation", value: "+300%" },
        { label: "Enterprise Inquiries", value: "+150%" },
        { label: "Brand Recognition", value: "+200%" }
      ]
    },
    {
      id: 2,
      title: "EcoCommerce Platform",
      category: "Web Development",
      tags: ["E-commerce", "Custom Development", "Sustainability"],
      description: "Custom e-commerce platform for sustainable fashion brand with integrated carbon footprint tracking.",
      challenge: "Need for custom sustainability features not available in standard platforms",
      solution: "Built custom platform with sustainability tracking and transparent supply chain",
      impact: "150% increase in conversion rate, 4.8/5 customer satisfaction",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      metrics: [
        { label: "Conversion Rate", value: "+150%" },
        { label: "Customer Satisfaction", value: "4.8/5" },
        { label: "Revenue Growth", value: "+225%" }
      ]
    },
    {
      id: 3,
      title: "FinanceForward Campaign",
      category: "Digital Marketing",
      tags: ["PPC", "Content Marketing", "Lead Generation"],
      description: "Multi-channel marketing campaign for fintech startup targeting SMB owners and financial advisors.",
      challenge: "High competition in fintech space with expensive keywords",
      solution: "Strategic content marketing combined with targeted PPC campaigns",
      impact: "4.2x ROAS, 500+ qualified leads in 3 months",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      metrics: [
        { label: "ROAS", value: "4.2x" },
        { label: "Qualified Leads", value: "500+" },
        { label: "Cost Per Lead", value: "-60%" }
      ]
    },
    {
      id: 4,
      title: "HealthTech Mobile App",
      category: "UX/UI Design",
      tags: ["Mobile App", "Healthcare", "User Experience"],
      description: "User-centered design for healthcare mobile app serving patients and healthcare providers.",
      challenge: "Complex healthcare workflows needed to be simple and intuitive",
      solution: "Extensive user research and iterative design process",
      impact: "4.8★ app store rating, 50K+ active users",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?auto=format&fit=crop&w=800&q=80",
      metrics: [
        { label: "App Store Rating", value: "4.8★" },
        { label: "Active Users", value: "50K+" },
        { label: "User Retention", value: "85%" }
      ]
    },
    {
      id: 5,
      title: "RetailPro SEO Transformation",
      category: "SEO & Content",
      tags: ["Technical SEO", "Content Strategy", "E-commerce"],
      description: "Complete SEO overhaul for national retail chain including technical optimization and content strategy.",
      challenge: "Poor organic visibility despite strong brand recognition",
      solution: "Technical SEO audit, content optimization, and link building strategy",
      impact: "400% increase in organic traffic, 250% boost in online sales",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80",
      metrics: [
        { label: "Organic Traffic", value: "+400%" },
        { label: "Online Sales", value: "+250%" },
        { label: "Keyword Rankings", value: "Top 3" }
      ]
    },
    {
      id: 6,
      title: "EduTech Social Campaign",
      category: "Social Media",
      tags: ["Social Strategy", "Video Content", "Community Building"],
      description: "Comprehensive social media strategy for online education platform targeting working professionals.",
      challenge: "Low engagement and limited community growth",
      solution: "Video-first content strategy with community building focus",
      impact: "300% follower growth, 500% engagement increase",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
      metrics: [
        { label: "Follower Growth", value: "+300%" },
        { label: "Engagement Rate", value: "+500%" },
        { label: "Course Enrollments", value: "+180%" }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-subtle">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Portfolio of 
            <span className="text-gradient block">Success Stories</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Every project is a partnership. Explore how we've helped ambitious brands 
            achieve remarkable growth through strategic marketing and creative excellence.
          </p>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projects.map((project) => (
              <Card key={project.id} className="group overflow-hidden border-border bg-card hover:bg-card-hover hover-lift">
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Badge variant="secondary" className="bg-primary/10 text-primary">
                      {project.category}
                    </Badge>
                    <Button variant="ghost" size="sm" className="group p-0 h-auto">
                      <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                    </Button>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-xs bg-muted px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    {project.metrics.map((metric, index) => (
                      <div key={index} className="text-center">
                        <div className="text-lg font-bold text-foreground">{metric.value}</div>
                        <div className="text-xs text-muted-foreground">{metric.label}</div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="space-y-3 text-sm">
                    <div>
                      <span className="font-medium text-foreground">Challenge: </span>
                      <span className="text-muted-foreground">{project.challenge}</span>
                    </div>
                    <div>
                      <span className="font-medium text-foreground">Solution: </span>
                      <span className="text-muted-foreground">{project.solution}</span>
                    </div>
                    <div>
                      <span className="font-medium text-foreground">Impact: </span>
                      <span className="text-muted-foreground">{project.impact}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Create Your Success Story?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Let's discuss how we can help you achieve similar results for your business.
          </p>
          <Button variant="hero" size="lg">
            Start Your Project
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Portfolio;