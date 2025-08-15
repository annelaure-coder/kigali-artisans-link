import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Globe, Award, Sparkles } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Heart,
      title: "Supporting Local Artisans",
      description: "Every purchase directly supports Rwandan craftspeople and their families, preserving traditional skills for future generations.",
    },
    {
      icon: Globe,
      title: "Global Marketplace",
      description: "Connect with buyers worldwide while showcasing the best of Rwandan craftsmanship and innovation.",
    },
    {
      icon: Award,
      title: "Quality Guaranteed",
      description: "All products undergo rigorous quality checks to ensure you receive authentic, high-quality Made in Rwanda items.",
    },
    {
      icon: Sparkles,
      title: "Cultural Heritage",
      description: "Each product tells a story of Rwandan culture, tradition, and the journey towards a modern, innovative society.",
    },
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <span className="text-primary font-medium">About Ganza Tech House</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
              Bridging Rwanda's Heritage with 
              <span className="block text-primary">Global Opportunities</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Ganza Tech House is more than a marketplace—it's a movement to showcase 
              Rwanda's incredible talent and craftsmanship to the world. We connect 
              passionate local artisans with global buyers who appreciate quality, 
              authenticity, and cultural richness.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-foreground">Direct trade with artisans</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-foreground">Sustainable business practices</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-foreground">Cultural preservation through commerce</span>
              </div>
            </div>

            <Button variant="hero" size="lg">
              Learn More About Our Mission
            </Button>
          </div>

          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="bg-gradient-card border-0 shadow-card hover:shadow-elegant transition-all duration-300">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;