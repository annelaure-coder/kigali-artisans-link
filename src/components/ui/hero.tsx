import { Button } from "@/components/ui/button";
import { ArrowRight, ShoppingBag, Users } from "lucide-react";
import heroImage from "@/assets/hero-products.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-hero overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Made in Rwanda Products"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-hero opacity-90"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="mb-6">
              <span className="inline-block bg-secondary/20 text-secondary-foreground px-4 py-2 rounded-full text-sm font-medium mb-4">
                🇷🇼 Made in Rwanda
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
                Discover Authentic
                <span className="block bg-gradient-secondary bg-clip-text text-transparent">
                  Rwandan Products
                </span>
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto lg:mx-0 mb-8">
                Connect with local artisans and businesses. Find unique, high-quality products 
                crafted with passion and tradition in the heart of Africa.
              </p>
            </div>

            {/* Call to Action */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <Button variant="secondary" size="lg" className="group">
                Browse Products
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10">
                Sell Your Products
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-8 max-w-md mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start text-secondary mb-2">
                  <ShoppingBag className="h-5 w-5 mr-2" />
                  <span className="text-2xl font-bold">500+</span>
                </div>
                <p className="text-primary-foreground/80 text-sm">Products Listed</p>
              </div>
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start text-secondary mb-2">
                  <Users className="h-5 w-5 mr-2" />
                  <span className="text-2xl font-bold">100+</span>
                </div>
                <p className="text-primary-foreground/80 text-sm">Local Artisans</p>
              </div>
            </div>
          </div>

          {/* Hero Image Card */}
          <div className="hidden lg:block">
            <div className="relative">
              <div className="bg-card rounded-2xl shadow-elegant p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <img
                  src={heroImage}
                  alt="Featured Products"
                  className="w-full h-80 object-cover rounded-lg"
                />
                <div className="mt-4">
                  <h3 className="text-lg font-semibold text-card-foreground">Featured Collection</h3>
                  <p className="text-muted-foreground">Handcrafted with love in Rwanda</p>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm font-medium">
                New Arrivals
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-secondary/10 rounded-full blur-xl"></div>
      <div className="absolute bottom-32 right-16 w-32 h-32 bg-accent/10 rounded-full blur-xl"></div>
    </section>
  );
};

export default Hero;