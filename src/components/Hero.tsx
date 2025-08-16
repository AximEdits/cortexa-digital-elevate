import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Briefcase, Smile, TrendingUp, Clock } from "lucide-react";
import { useCountUp } from "@/hooks/useCountUp";
import FlowFieldAnimation from "./FlowFieldAnimation";

const Hero = () => {
  const projectsCounter = useCountUp({ end: 200 });
  const clientsCounter = useCountUp({ end: 50 });
  const roiCounter = useCountUp({ end: 300 });
  const supportCounter = useCountUp({ end: 24 });

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-subtle"></div>
      <FlowFieldAnimation />
      <div className="absolute top-20 left-10 w-32 h-32 bg-brand-primary/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-electric-blue/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight mb-6">
            <span className="block">Strategic.</span>
            <span className="block text-gradient">Creative.</span>
            <span className="block">Digital.</span>
          </h1>
          
          <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-2xl md:max-w-3xl mx-auto mb-8 leading-relaxed px-4">
            We help ambitious brands grow faster with data-driven marketing, world-class design, and cutting-edge technology.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 px-4">
            <Button variant="hero" size="lg" className="group w-full sm:w-auto">
              Let's Elevate Your Brand
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            
            <Button variant="outline" size="lg" className="group w-full sm:w-auto">
              <Play className="mr-2 h-5 w-5" />
              Watch Our Story
            </Button>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-4xl mx-auto px-4">
            <div ref={projectsCounter.ref} className="animate-scale-in" style={{ animationDelay: "0.2s" }}>
              <div className="flex flex-col items-center mb-2">
                <Briefcase className="h-6 md:h-8 w-6 md:w-8 text-brand-primary mb-2" />
                <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground">{projectsCounter.count}+</div>
                <div className="text-xs md:text-sm text-muted-foreground text-center">Projects Delivered</div>
              </div>
            </div>
            <div ref={clientsCounter.ref} className="animate-scale-in" style={{ animationDelay: "0.3s" }}>
              <div className="flex flex-col items-center mb-2">
                <Smile className="h-6 md:h-8 w-6 md:w-8 text-brand-primary mb-2" />
                <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground">{clientsCounter.count}+</div>
                <div className="text-xs md:text-sm text-muted-foreground text-center">Happy Clients</div>
              </div>
            </div>
            <div ref={roiCounter.ref} className="animate-scale-in" style={{ animationDelay: "0.4s" }}>
              <div className="flex flex-col items-center mb-2">
                <TrendingUp className="h-6 md:h-8 w-6 md:w-8 text-brand-primary mb-2" />
                <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground">{roiCounter.count}%</div>
                <div className="text-xs md:text-sm text-muted-foreground text-center">Avg. ROI Increase</div>
              </div>
            </div>
            <div ref={supportCounter.ref} className="animate-scale-in" style={{ animationDelay: "0.5s" }}>
              <div className="flex flex-col items-center mb-2">
                <Clock className="h-6 md:h-8 w-6 md:w-8 text-brand-primary mb-2" />
                <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground">{supportCounter.count}/7</div>
                <div className="text-xs md:text-sm text-muted-foreground text-center">Support Available</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center">
          <div className="w-1 h-3 bg-muted-foreground rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;