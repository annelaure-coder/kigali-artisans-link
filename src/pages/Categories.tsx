import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, TrendingUp } from "lucide-react";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/ui/footer";
import craftsImage from "@/assets/crafts-category.jpg";
import techImage from "@/assets/tech-category.jpg";
import textilesImage from "@/assets/textiles-category.jpg";

const Categories = () => {
  const categories = [
    {
      title: "Traditional Crafts",
      description: "Handwoven baskets, pottery, wood carvings, and traditional art pieces that showcase Rwanda's rich cultural heritage",
      image: craftsImage,
      productCount: 150,
      trending: true,
      subcategories: ["Baskets", "Pottery", "Wood Carving", "Paintings", "Sculptures"],
      featured: "Agaseke Baskets"
    },
    {
      title: "Modern Technology",
      description: "Innovative tech solutions, mobile apps, IoT devices, and digital products developed by Rwandan tech companies",
      image: techImage,
      productCount: 80,
      trending: false,
      subcategories: ["Mobile Apps", "IoT Devices", "Software", "Hardware", "Digital Services"],
      featured: "AgriTech Solutions"
    },
    {
      title: "Textiles & Fashion",
      description: "Beautiful fabrics, traditional and modern clothing, accessories, and fashion items made from local materials",
      image: textilesImage,
      productCount: 120,
      trending: true,
      subcategories: ["Traditional Wear", "Modern Fashion", "Accessories", "Fabrics", "Shoes"],
      featured: "Kitenge Collections"
    },
    {
      title: "Food & Beverages",
      description: "Premium coffee, tea, honey, spices, and other food products that represent Rwanda's agricultural excellence",
      image: "/placeholder.svg",
      productCount: 95,
      trending: true,
      subcategories: ["Coffee", "Tea", "Honey", "Spices", "Processed Foods"],
      featured: "Rwanda Coffee"
    },
    {
      title: "Home & Living",
      description: "Furniture, home decor, kitchenware, and lifestyle products crafted by local artisans and manufacturers",
      image: "/placeholder.svg",
      productCount: 75,
      trending: false,
      subcategories: ["Furniture", "Decor", "Kitchenware", "Lighting", "Textiles"],
      featured: "Bamboo Furniture"
    },
    {
      title: "Health & Beauty",
      description: "Natural skincare, traditional medicines, wellness products, and beauty items made from local ingredients",
      image: "/placeholder.svg",
      productCount: 60,
      trending: true,
      subcategories: ["Skincare", "Traditional Medicine", "Cosmetics", "Wellness", "Personal Care"],
      featured: "Natural Skincare"
    }
  ];

  const featuredStats = [
    { label: "Total Products", value: "580+" },
    { label: "Active Sellers", value: "120+" },
    { label: "Product Categories", value: "15+" },
    { label: "Daily Orders", value: "50+" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-8">
        {/* Hero Section */}
        <section className="bg-gradient-primary py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              Product Categories
            </h1>
            <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
              Explore our diverse range of authentic Rwandan products across various categories
            </p>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {featuredStats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Browse by Category
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Each category represents the best of Rwandan craftsmanship and innovation
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                      
                      <div className="absolute top-4 left-4 flex gap-2">
                        {category.trending && (
                          <Badge variant="secondary" className="bg-primary text-primary-foreground">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            Trending
                          </Badge>
                        )}
                      </div>
                      
                      <div className="absolute bottom-4 left-4 text-primary-foreground">
                        <span className="text-lg font-bold">{category.productCount}+</span>
                        <span className="text-sm block">Products</span>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {category.title}
                      </h3>
                      <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                        {category.description}
                      </p>
                      
                      <div className="mb-4">
                        <p className="text-sm font-medium text-foreground mb-2">Featured: {category.featured}</p>
                        <div className="flex flex-wrap gap-1">
                          {category.subcategories.slice(0, 3).map((sub, subIndex) => (
                            <Badge key={subIndex} variant="outline" className="text-xs">
                              {sub}
                            </Badge>
                          ))}
                          {category.subcategories.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{category.subcategories.length - 3} more
                            </Badge>
                          )}
                        </div>
                      </div>
                      
                      <Button variant="ghost" className="p-0 h-auto text-primary hover:text-primary-glow w-full justify-start">
                        Explore {category.title}
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-primary">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-primary-foreground mb-4">
              Ready to Explore?
            </h2>
            <p className="text-primary-foreground/90 text-lg mb-8 max-w-2xl mx-auto">
              Start browsing products from these categories and support local Rwandan businesses
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg">
                Browse All Products
              </Button>
              <Button variant="outline" size="lg" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                Become a Seller
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Categories;