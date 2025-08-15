import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, Star, Heart } from "lucide-react";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/ui/footer";

const Products = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const products = [
    {
      id: 1,
      name: "Handwoven Agaseke Basket",
      price: 45000,
      category: "crafts",
      image: "/placeholder.svg",
      rating: 4.8,
      reviews: 24,
      seller: "Imena Cooperative",
      location: "Kigali, Rwanda"
    },
    {
      id: 2,
      name: "Rwanda Coffee Premium Blend",
      price: 25000,
      category: "food",
      image: "/placeholder.svg",
      rating: 4.9,
      reviews: 67,
      seller: "Thousand Hills Coffee",
      location: "Huye, Rwanda"
    },
    {
      id: 3,
      name: "Traditional Kitenge Dress",
      price: 85000,
      category: "textiles",
      image: "/placeholder.svg",
      rating: 4.7,
      reviews: 31,
      seller: "Ubunyangazi Fashion",
      location: "Kigali, Rwanda"
    },
    {
      id: 4,
      name: "Smart IoT Agriculture Sensor",
      price: 150000,
      category: "tech",
      image: "/placeholder.svg",
      rating: 4.6,
      reviews: 18,
      seller: "AgriTech Rwanda",
      location: "Kigali, Rwanda"
    },
    {
      id: 5,
      name: "Ceramic Pottery Set",
      price: 55000,
      category: "crafts",
      image: "/placeholder.svg",
      rating: 4.8,
      reviews: 42,
      seller: "Nyamirambo Artists",
      location: "Kigali, Rwanda"
    },
    {
      id: 6,
      name: "Mobile Banking App",
      price: 200000,
      category: "tech",
      image: "/placeholder.svg",
      rating: 4.5,
      reviews: 12,
      seller: "FinTech Rwanda",
      location: "Kigali, Rwanda"
    }
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('rw-RW', {
      style: 'currency',
      currency: 'RWF',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-8">
        {/* Hero Section */}
        <section className="bg-gradient-primary py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              Made in Rwanda Products
            </h1>
            <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
              Discover authentic Rwandan products crafted with skill, passion, and cultural heritage
            </p>
          </div>
        </section>

        {/* Filters Section */}
        <section className="py-8 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="flex-1 max-w-md">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              
              <div className="flex gap-4 items-center">
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-48">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="crafts">Traditional Crafts</SelectItem>
                    <SelectItem value="tech">Technology</SelectItem>
                    <SelectItem value="textiles">Textiles & Fashion</SelectItem>
                    <SelectItem value="food">Food & Beverages</SelectItem>
                  </SelectContent>
                </Select>
                
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  More Filters
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-foreground">
                {filteredProducts.length} Products Found
              </h2>
              <Select defaultValue="featured">
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <Card key={product.id} className="group cursor-pointer bg-gradient-card border-0 shadow-card hover:shadow-elegant transition-all duration-300 overflow-hidden">
                  <CardContent className="p-0">
                    <div className="relative overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-4 right-4">
                        <Button size="sm" variant="ghost" className="bg-background/80 backdrop-blur-sm">
                          <Heart className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="absolute bottom-4 left-4">
                        <Badge variant="secondary" className="bg-background/90 text-foreground">
                          {product.category}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex items-center">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-medium ml-1">{product.rating}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
                      </div>
                      
                      <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {product.name}
                      </h3>
                      
                      <p className="text-2xl font-bold text-primary mb-2">
                        {formatPrice(product.price)}
                      </p>
                      
                      <div className="text-sm text-muted-foreground mb-4">
                        <p className="font-medium">{product.seller}</p>
                        <p>{product.location}</p>
                      </div>
                      
                      <Button className="w-full" variant="default">
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground mb-4">No products found matching your criteria</p>
                <Button onClick={() => {setSearchTerm(""); setSelectedCategory("all");}}>
                  Clear Filters
                </Button>
              </div>
            )}

            {/* Load More */}
            {filteredProducts.length > 0 && (
              <div className="text-center mt-12">
                <Button variant="outline" size="lg">
                  Load More Products
                </Button>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Products;