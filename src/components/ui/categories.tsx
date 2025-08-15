import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import craftsImage from "@/assets/crafts-category.jpg";
import techImage from "@/assets/tech-category.jpg";
import textilesImage from "@/assets/textiles-category.jpg";

const Categories = () => {
  const categories = [
    {
      title: "Traditional Crafts",
      description: "Handwoven baskets, pottery, and traditional art pieces",
      image: craftsImage,
      productCount: "150+ Products",
    },
    {
      title: "Modern Technology",
      description: "Innovative tech solutions and digital products",
      image: techImage,
      productCount: "80+ Products",
    },
    {
      title: "Textiles & Fashion",
      description: "Beautiful fabrics, clothing, and fashion accessories",
      image: textilesImage,
      productCount: "120+ Products",
    },
  ];

  return (
    <section id="categories" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-medium">Product Categories</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Explore Our Collections
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover authentic Rwandan products across various categories, 
            each crafted with skill and cultural heritage.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <Card key={index} className="group cursor-pointer bg-gradient-card border-0 shadow-card hover:shadow-elegant transition-all duration-300 overflow-hidden">
              <CardContent className="p-0">
                <div className="relative overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-primary-foreground">
                    <span className="text-sm font-medium">{category.productCount}</span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {category.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {category.description}
                  </p>
                  <Button variant="ghost" className="p-0 h-auto text-primary hover:text-primary-glow">
                    Explore Category
                    <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            View All Categories
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Categories;