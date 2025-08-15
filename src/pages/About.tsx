import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Target, Lightbulb, Rocket, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Strategic Thinking",
      description: "Every campaign starts with strategy. We dig deep to understand your business, audience, and goals before crafting solutions that deliver real results."
    },
    {
      icon: Lightbulb,
      title: "Creative Excellence",
      description: "Great marketing isn't just effective—it's memorable. We blend creativity with strategy to create campaigns that stand out and drive engagement."
    },
    {
      icon: Rocket,
      title: "Digital Innovation",
      description: "We stay ahead of the curve with the latest tools, technologies, and trends to ensure your brand remains competitive in the digital landscape."
    },
    {
      icon: Users,
      title: "Partnership Approach",
      description: "We're not just a vendor—we're your growth partner. Your success is our success, and we're committed to building long-term relationships."
    }
  ];

  const team = [
    {
      name: "Sarah Mitchell",
      role: "Founder & CEO",
      bio: "Former VP of Marketing at tech unicorn with 15+ years driving growth for ambitious brands.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&w=300&q=80"
    },
    {
      name: "Marcus Chen",
      role: "Creative Director",
      bio: "Award-winning designer and creative strategist with expertise in brand identity and digital experiences.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80"
    },
    {
      name: "Elena Rodriguez",
      role: "Head of Strategy",
      bio: "Data-driven strategist specializing in performance marketing and conversion optimization.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80"
    },
    {
      name: "David Kim",
      role: "Technical Lead",
      bio: "Full-stack developer and digital architect building high-performance web experiences.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-subtle">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Where Strategy Meets 
            <span className="text-gradient block">Creative Excellence</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            We're a team of strategists, creatives, and digital experts united by one mission: 
            helping ambitious brands achieve extraordinary growth through intelligent marketing.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Cortexa Digital was born from a simple observation: too many marketing agencies 
                  focus on tactics without strategy, creativity without purpose, or data without insight.
                </p>
                <p>
                  We founded Cortexa to bridge that gap—combining strategic thinking with creative 
                  excellence and cutting-edge technology to deliver marketing that doesn't just look 
                  good, but drives real business results.
                </p>
                <p>
                  Today, we're proud to partner with ambitious brands across industries, from 
                  high-growth startups to established enterprises, helping them navigate the 
                  complex digital landscape and achieve sustainable growth.
                </p>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80" 
                alt="Team collaboration" 
                className="rounded-lg shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-brand-primary text-white p-6 rounded-lg shadow-xl">
                <div className="text-2xl font-bold">200+</div>
                <div className="text-sm">Projects Delivered</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Core Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These principles guide everything we do and define how we approach 
              every client partnership and project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <Card key={value.title} className="border-border bg-card hover:bg-card-hover hover-lift">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Meet Our Team</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The talented individuals who bring strategy, creativity, and expertise 
              to every project we undertake.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={member.name} className="border-border bg-card hover:bg-card-hover hover-lift text-center">
                <CardContent className="p-6">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-24 h-24 rounded-full object-cover mx-auto mb-4"
                  />
                  <h3 className="text-lg font-bold mb-1">{member.name}</h3>
                  <p className="text-primary font-medium text-sm mb-3">{member.role}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Approach</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <span className="text-primary font-bold text-xl">1</span>
              </div>
              <h3 className="text-xl font-bold">Strategy</h3>
              <p className="text-muted-foreground">
                Deep discovery and strategic planning to understand your goals and audience.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <span className="text-primary font-bold text-xl">2</span>
              </div>
              <h3 className="text-xl font-bold">Creative</h3>
              <p className="text-muted-foreground">
                Compelling creative execution that brings your brand story to life.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <span className="text-primary font-bold text-xl">3</span>
              </div>
              <h3 className="text-xl font-bold">Execution</h3>
              <p className="text-muted-foreground">
                Flawless implementation and continuous optimization for maximum results.
              </p>
            </div>
          </div>
          <Button variant="hero" size="lg">
            Work With Us
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;