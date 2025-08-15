import Navbar from "@/components/ui/navbar";
import Hero from "@/components/ui/hero";
import Categories from "@/components/ui/categories";
import About from "@/components/ui/about";
import HowItWorks from "@/components/ui/how-it-works";
import Footer from "@/components/ui/footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Categories />
      <About />
      <HowItWorks />
      <Footer />
    </main>
  );
};

export default Index;
