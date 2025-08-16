import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from 'embla-carousel-react';
import { useCallback, useEffect, useState } from 'react';

const Testimonials = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: true,
    align: 'start',
    breakpoints: {
      '(min-width: 768px)': { slidesToScroll: 1 },
      '(min-width: 1024px)': { slidesToScroll: 1 }
    }
  });
  const [prevBtnDisabled, setPrevBtnDisabled] = useState(true);
  const [nextBtnDisabled, setNextBtnDisabled] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback((index: number) => {
    if (emblaApi) emblaApi.scrollTo(index);
  }, [emblaApi]);

  const onInit = useCallback((emblaApi: any) => {
    setScrollSnaps(emblaApi.scrollSnapList());
  }, []);

  const onSelect = useCallback((emblaApi: any) => {
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setPrevBtnDisabled(!emblaApi.canScrollPrev());
    setNextBtnDisabled(!emblaApi.canScrollNext());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;

    onInit(emblaApi);
    onSelect(emblaApi);
    emblaApi.on('reInit', onInit);
    emblaApi.on('reInit', onSelect);
    emblaApi.on('select', onSelect);
  }, [emblaApi, onInit, onSelect]);

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "CEO, TechVision",
      company: "TechVision Inc.",
      companyLogo: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=120&q=80",
      content: "Cortexa transformed our entire digital presence. Their strategic approach to branding and marketing drove a 400% increase in qualified leads within just 6 months.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&w=150&q=80"
    },
    {
      name: "Marcus Rodriguez",
      role: "Founder, GreenLoop",
      company: "GreenLoop Solutions",
      companyLogo: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=120&q=80",
      content: "The team at Cortexa doesn't just execute—they innovate. Their creative campaigns helped us reach sustainability-conscious consumers in ways we never imagined possible.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80"
    },
    {
      name: "Emily Thompson",
      role: "CMO, FinanceNext",
      company: "FinanceNext",
      companyLogo: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=120&q=80",
      content: "Working with Cortexa was a game-changer. Their data-driven approach and creative excellence helped us achieve a 250% ROI on our marketing spend.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80"
    },
    {
      name: "David Park",
      role: "VP Marketing, HealthTech",
      company: "HealthTech Solutions",
      companyLogo: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=120&q=80",
      content: "Cortexa's expertise in healthcare marketing is unmatched. They helped us navigate complex regulations while delivering exceptional results.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
    },
    {
      name: "Lisa Wang",
      role: "Founder, RetailPro",
      company: "RetailPro",
      companyLogo: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=120&q=80",
      content: "From e-commerce optimization to social media strategy, Cortexa elevated our retail brand to new heights. Sales increased by 180% in the first quarter.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
    }
  ];

  const companies = [
    { name: "TechVision", logo: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=200&q=80" },
    { name: "GreenLoop", logo: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=200&q=80" },
    { name: "FinanceNext", logo: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=200&q=80" },
    { name: "HealthTech", logo: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=200&q=80" },
    { name: "RetailPro", logo: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=200&q=80" },
    { name: "EduTech", logo: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=200&q=80" }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Client Logos */}
        <div className="text-center mb-16">
          <p className="text-muted-foreground mb-8">Trusted by ambitious brands worldwide</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center opacity-60">
            {companies.map((company) => (
              <div key={company.name} className="flex items-center justify-center">
                <div className="w-24 h-12 bg-muted/50 rounded flex items-center justify-center">
                  <span className="text-sm font-medium text-muted-foreground">{company.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What Our Clients Say
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Don't just take our word for it. Here's what industry leaders say about 
            partnering with Cortexa Digital.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative">
          {/* Navigation Arrows */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 z-10 -ml-4 md:-ml-12">
            <Button
              variant="outline"
              size="icon"
              className="h-12 w-12 rounded-full bg-background shadow-lg hover:bg-card"
              onClick={scrollPrev}
              disabled={prevBtnDisabled}
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </div>
          
          <div className="absolute right-0 top-1/2 -translate-y-1/2 z-10 -mr-4 md:-mr-12">
            <Button
              variant="outline"
              size="icon"
              className="h-12 w-12 rounded-full bg-background shadow-lg hover:bg-card"
              onClick={scrollNext}
              disabled={nextBtnDisabled}
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>

          {/* Carousel */}
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex touch-pan-y">
              {testimonials.map((testimonial, index) => (
                <div 
                  key={testimonial.name} 
                  className="flex-[0_0_100%] min-w-0 pl-4 md:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
                >
                  <Card className="border-border bg-card hover:bg-card-hover hover-lift mx-2 h-full">
                    <CardContent className="p-6 flex flex-col h-full">
                      {/* Rating - More Prominent */}
                      <div className="flex justify-center mb-6">
                        <div className="flex gap-1 p-2 bg-yellow-50 rounded-lg">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="h-6 w-6 fill-current text-yellow-400" />
                          ))}
                        </div>
                      </div>

                      {/* Content */}
                      <blockquote className="text-foreground mb-6 leading-relaxed text-center flex-grow">
                        "{testimonial.content}"
                      </blockquote>

                      {/* Author with Company Logo */}
                      <div className="flex items-center justify-center">
                        <div className="flex items-center">
                          <img 
                            src={testimonial.avatar} 
                            alt={testimonial.name}
                            className="w-12 h-12 rounded-full object-cover mr-3"
                          />
                          <div className="text-center">
                            <div className="font-semibold text-foreground flex items-center gap-2">
                              {testimonial.name}
                              <img 
                                src={testimonial.companyLogo} 
                                alt={testimonial.company}
                                className="w-6 h-6 rounded object-cover"
                              />
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {testimonial.role}
                            </div>
                            <div className="text-xs text-muted-foreground font-medium">
                              {testimonial.company}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {scrollSnaps.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === selectedIndex 
                    ? 'bg-primary scale-125' 
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
                onClick={() => scrollTo(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;