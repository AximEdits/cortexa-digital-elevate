import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown, ArrowRight } from "lucide-react";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Services = () => {
  const [openSections, setOpenSections] = useState<string[]>(["branding"]);

  const toggleSection = (section: string) => {
    setOpenSections(prev => 
      prev.includes(section) 
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const serviceCategories = [
    {
      id: "branding",
      title: "Branding & Creative",
      description: "Strategic brand positioning and visual identity that resonates with your audience",
      services: [
        "Brand Strategy & Positioning",
        "Logo & Visual Identity Design", 
        "Brand Guidelines & Asset Creation",
        "Creative Content & Graphic Design"
      ]
    },
    {
      id: "web",
      title: "Web & Digital Development",
      description: "Custom digital experiences built for performance and conversion",
      services: [
        "Website Design & Development (WordPress, Shopify, Custom)",
        "Landing Page Design & Optimization",
        "Web & App Maintenance & Support",
        "UX/UI Design & Prototyping"
      ]
    },
    {
      id: "search",
      title: "Search & Visibility",
      description: "Comprehensive strategies to maximize your online visibility and reach",
      services: [
        "SEO (On-Page, Technical, Local)",
        "Link Building",
        "SEM / PPC (Google Ads, Bing Ads)"
      ]
    },
    {
      id: "social",
      title: "Social Media Marketing",
      description: "Strategic social media management across all major platforms",
      services: [
        "Social Strategy & Content Planning",
        "Organic Management",
        "Paid Advertising (Meta, TikTok, LinkedIn)",
        "Influencer Marketing"
      ]
    },
    {
      id: "content",
      title: "Content & Communications",
      description: "Compelling content that tells your brand story and drives engagement",
      services: [
        "Content Marketing (Blogs, Articles, Whitepapers)",
        "Copywriting & Ad Copy",
        "Email Campaigns & Automation",
        "Video Marketing & Motion Graphics"
      ]
    },
    {
      id: "analytics",
      title: "Analytics & Conversion",
      description: "Data-driven optimization to maximize your marketing ROI",
      services: [
        "CRO (Conversion Rate Optimization)",
        "Web Analytics (GA4, Data Studio)",
        "Marketing Automation Setup (HubSpot, Mailchimp, ActiveCampaign)",
        "A/B Testing"
      ]
    },
    {
      id: "specialized",
      title: "Specialized Campaigns",
      description: "Tailored marketing strategies for specific business needs",
      services: [
        "E-commerce Marketing Strategies",
        "Lead Generation",
        "Event Marketing & Promotions",
        "Reputation Management & Online PR"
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
            Full-Service Digital 
            <span className="text-gradient block">Marketing Solutions</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            From strategy to execution, we provide comprehensive marketing services 
            that drive real business growth and measurable results.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {serviceCategories.map((category) => (
              <Card key={category.id} className="border-border bg-card">
                <Collapsible
                  open={openSections.includes(category.id)}
                  onOpenChange={() => toggleSection(category.id)}
                >
                  <CollapsibleTrigger asChild>
                    <CardHeader className="cursor-pointer hover:bg-card-hover transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="text-left">
                          <CardTitle className="text-2xl font-bold mb-2">
                            {category.title}
                          </CardTitle>
                          <CardDescription className="text-muted-foreground">
                            {category.description}
                          </CardDescription>
                        </div>
                        <ChevronDown 
                          className={`h-6 w-6 text-muted-foreground transition-transform ${
                            openSections.includes(category.id) ? 'rotate-180' : ''
                          }`} 
                        />
                      </div>
                    </CardHeader>
                  </CollapsibleTrigger>
                  
                  <CollapsibleContent>
                    <CardContent className="pt-0">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {category.services.map((service) => (
                          <div 
                            key={service} 
                            className="flex items-center p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors"
                          >
                            <div className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                            <span className="text-foreground">{service}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </CollapsibleContent>
                </Collapsible>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Let's discuss which services are right for your business goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg">
              Get Custom Quote
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg">
              Schedule Consultation
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;