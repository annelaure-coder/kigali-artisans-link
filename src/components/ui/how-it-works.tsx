import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, ShoppingCart, Truck, Star } from "lucide-react";

const HowItWorks = () => {
  const buyerSteps = [
    {
      icon: Search,
      title: "Discover Products",
      description: "Browse our curated collection of authentic Made in Rwanda products across various categories.",
    },
    {
      icon: ShoppingCart,
      title: "Easy Ordering",
      description: "Add items to your cart and checkout securely with multiple payment options available.",
    },
    {
      icon: Truck,
      title: "Fast Delivery",
      description: "We handle packaging and shipping to get your products delivered safely to your doorstep.",
    },
    {
      icon: Star,
      title: "Share Experience",
      description: "Rate and review your products to help other buyers and support our artisan community.",
    },
  ];

  const sellerSteps = [
    {
      number: "01",
      title: "Create Your Profile",
      description: "Set up your artisan profile and showcase your story, skills, and craftsmanship background.",
    },
    {
      number: "02", 
      title: "List Your Products",
      description: "Upload high-quality photos and detailed descriptions of your handcrafted products.",
    },
    {
      number: "03",
      title: "Manage Orders",
      description: "Receive notifications for new orders and manage your inventory through our seller dashboard.",
    },
    {
      number: "04",
      title: "Grow Your Business",
      description: "Build your reputation, gain customer reviews, and expand your reach to global markets.",
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-medium">How It Works</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Simple Steps to Get Started
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Whether you're looking to buy authentic Rwandan products or sell your 
            handcrafted items, our platform makes it easy.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* For Buyers */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
              For Buyers
            </h3>
            <div className="space-y-6">
              {buyerSteps.map((step, index) => (
                <Card key={index} className="bg-gradient-card border-0 shadow-card hover:shadow-elegant transition-all duration-300">
                  <CardContent className="p-6 flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                      <step.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-foreground mb-2">
                        {step.title}
                      </h4>
                      <p className="text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="text-center mt-8">
              <Button variant="hero" size="lg">
                Start Shopping
              </Button>
            </div>
          </div>

          {/* For Sellers */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
              For Sellers
            </h3>
            <div className="space-y-6">
              {sellerSteps.map((step, index) => (
                <Card key={index} className="bg-gradient-card border-0 shadow-card hover:shadow-elegant transition-all duration-300">
                  <CardContent className="p-6 flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-secondary rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-secondary-foreground font-bold text-lg">
                        {step.number}
                      </span>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-foreground mb-2">
                        {step.title}
                      </h4>
                      <p className="text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="text-center mt-8">
              <Button variant="outline" size="lg">
                Become a Seller
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;