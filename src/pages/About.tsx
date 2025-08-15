import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Target, Award, Globe, Heart, Lightbulb } from "lucide-react";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/ui/footer";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Cultural Heritage",
      description: "Preserving and promoting Rwanda's rich cultural traditions through authentic products"
    },
    {
      icon: Users,
      title: "Community Impact",
      description: "Empowering local artisans, cooperatives, and small businesses across Rwanda"
    },
    {
      icon: Target,
      title: "Quality Excellence",
      description: "Ensuring every product meets the highest standards of craftsmanship and authenticity"
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Connecting Rwandan products with buyers worldwide through digital innovation"
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Blending traditional craftsmanship with modern technology and design"
    },
    {
      icon: Award,
      title: "Sustainability",
      description: "Supporting environmentally conscious production and fair trade practices"
    }
  ];

  const team = [
    {
      name: "Jean Baptiste Uwimana",
      role: "Founder & CEO",
      image: "/placeholder.svg",
      description: "Passionate about connecting Rwandan culture with global markets"
    },
    {
      name: "Clarisse Mukamana",
      role: "Head of Artisan Relations",
      image: "/placeholder.svg",
      description: "Building strong partnerships with local cooperatives and craftspeople"
    },
    {
      name: "Samuel Niyonkuru",
      role: "Technology Director",
      image: "/placeholder.svg",
      description: "Leading digital innovation to support Made in Rwanda products"
    }
  ];

  const milestones = [
    { year: "2020", event: "Ganza Tech House Founded", description: "Started with a vision to promote Rwandan products globally" },
    { year: "2021", event: "First 50 Artisans", description: "Onboarded our first group of talented local craftspeople" },
    { year: "2022", event: "International Expansion", description: "Launched platform to connect with international buyers" },
    { year: "2023", event: "1000+ Products", description: "Reached milestone of 1000 authentic Rwandan products" },
    { year: "2024", event: "Global Recognition", description: "Recognized as leading platform for African artisan products" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-8">
        {/* Hero Section */}
        <section className="bg-gradient-primary py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6">
                About Ganza Tech House
              </h1>
              <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 leading-relaxed">
                We are passionate about showcasing the beauty, craftsmanship, and innovation of Rwanda 
                through our platform connecting authentic Made in Rwanda products with global buyers.
              </p>
              <Button variant="secondary" size="lg">
                Join Our Mission
              </Button>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <Badge variant="outline" className="mb-4">Our Mission</Badge>
                <h2 className="text-3xl font-bold text-foreground mb-6">
                  Empowering Rwanda's Creative Economy
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                  Our mission is to create a thriving ecosystem where Rwandan artisans, entrepreneurs, 
                  and businesses can showcase their products to the world, while preserving cultural 
                  heritage and driving economic growth.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="bg-primary/10 p-2 rounded-lg">
                      <Target className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Authentic Products</h4>
                      <p className="text-muted-foreground text-sm">Curating genuine Made in Rwanda products</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="bg-primary/10 p-2 rounded-lg">
                      <Users className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Community Support</h4>
                      <p className="text-muted-foreground text-sm">Supporting local artisans and businesses</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="bg-primary/10 p-2 rounded-lg">
                      <Globe className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Global Reach</h4>
                      <p className="text-muted-foreground text-sm">Connecting Rwanda with the world</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img
                  src="/placeholder.svg"
                  alt="Rwanda landscape"
                  className="rounded-2xl shadow-elegant w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4">Our Values</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                What Drives Us Forward
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Our values guide every decision we make and every partnership we build
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <Card key={index} className="bg-gradient-card border-0 shadow-card hover:shadow-elegant transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <value.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-3">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4">Our Journey</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Milestones & Achievements
              </h2>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <div key={index} className="flex gap-6 items-start">
                    <div className="bg-primary text-primary-foreground font-bold text-lg px-4 py-2 rounded-lg min-w-20 text-center">
                      {milestone.year}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-foreground mb-2">
                        {milestone.event}
                      </h3>
                      <p className="text-muted-foreground">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4">Our Team</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Meet the People Behind Ganza
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Passionate individuals working together to promote Rwandan excellence
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {team.map((member, index) => (
                <Card key={index} className="bg-gradient-card border-0 shadow-card hover:shadow-elegant transition-all duration-300 text-center">
                  <CardContent className="p-6">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                    />
                    <h3 className="text-xl font-semibold text-foreground mb-1">
                      {member.name}
                    </h3>
                    <p className="text-primary font-medium mb-3">
                      {member.role}
                    </p>
                    <p className="text-muted-foreground text-sm">
                      {member.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-gradient-primary">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Join Our Community
            </h2>
            <p className="text-primary-foreground/90 text-lg mb-8 max-w-2xl mx-auto">
              Whether you're an artisan, entrepreneur, or buyer, be part of Rwanda's growing creative economy
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg">
                Become a Seller
              </Button>
              <Button variant="outline" size="lg" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                Start Buying
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;