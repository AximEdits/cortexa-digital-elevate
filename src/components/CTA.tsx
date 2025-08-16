import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, MessageCircle } from "lucide-react";

const CTA = () => {
  return (
    <section className="py-24 bg-gradient-hero relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-primary/95"></div>
      
      {/* Abstract Background Shapes */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-48 h-48 bg-white/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-white/8 rounded-full blur-2xl animate-pulse delay-500"></div>
      <div className="absolute bottom-1/3 right-1/3 w-40 h-40 bg-white/6 rounded-full blur-3xl animate-pulse delay-700"></div>
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-primary/30"></div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Let's Build Your Brand's Next Big Win.
        </h2>
        <p className="text-xl text-white/90 mb-8 leading-relaxed max-w-3xl mx-auto">
          Schedule a free 30-minute strategy call and discover how we can help grow your business with data, design, and digital performance.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            variant="secondary" 
            size="lg" 
            className="group bg-white text-primary hover:bg-white/90"
          >
            <Calendar className="mr-2 h-5 w-5" />
            Book Strategy Call
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
          
          <Button 
            variant="outline" 
            size="lg" 
            className="group border-white/30 text-primary hover:bg-white/10 hover:border-white/50"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Get Free Quote
          </Button>
        </div>
        
        {/* Trust Badges */}
        <div className="mt-8 mb-6">
          <p className="text-white/70 text-sm mb-4">Trusted by 200+ businesses worldwide</p>
          <div className="flex flex-wrap justify-center items-center gap-6">
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
              <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">★</span>
              </div>
              <span className="text-white/90 text-sm font-medium">Clutch 5.0★</span>
            </div>
            
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
              <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">G</span>
              </div>
              <span className="text-white/90 text-sm font-medium">Google Partner</span>
            </div>
            
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
              <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">✓</span>
              </div>
              <span className="text-white/90 text-sm font-medium">500+ Reviews</span>
            </div>
          </div>
        </div>
        
        <div className="mt-8 text-white/80 text-sm">
          <p>✓ Free 30-minute strategy session</p>
          <p>✓ Custom marketing audit included</p>
          <p>✓ No obligation, just insights</p>
        </div>
      </div>
    </section>
  );
};

export default CTA;