import { useQuery } from "@tanstack/react-query";
import { type Content } from "@shared/schema";
import Navbar from "@/components/navbar";
import HeroSection from "@/components/hero-section";
import ContentCarousel from "@/components/content-carousel";

export default function Home() {
  const { data: allContent = [], isLoading } = useQuery<Content[]>({
    queryKey: ["/api/content"],
  });

  const epicTales = allContent.filter(content => content.category === "Epic Tales");
  const divineLegends = allContent.filter(content => content.category === "Divine Legends");
  const culturalClassics = allContent.filter(content => content.category === "Cultural Classics");

  const featuredContent = allContent.find(content => content.id === "ramayana");

  if (isLoading) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <div className="text-gold-400 text-xl">Loading Swarna Bharat...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-900 text-white">
      <Navbar />
      
      <main className="pt-20">
        {featuredContent && <HeroSection content={featuredContent} />}
        
        <div className="container mx-auto px-4 py-16 space-y-16">
          <ContentCarousel 
            title="Epic Tales" 
            content={epicTales}
            data-testid="epic-tales-carousel"
          />
          
          <ContentCarousel 
            title="Divine Legends" 
            content={divineLegends}
            data-testid="divine-legends-carousel"
          />
          
          <ContentCarousel 
            title="Cultural Classics" 
            content={culturalClassics}
            data-testid="cultural-classics-carousel"
          />
        </div>
      </main>
    </div>
  );
}
