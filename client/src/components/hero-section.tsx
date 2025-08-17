import { Link } from "wouter";
import { Play, Plus } from "lucide-react";
import { type Content } from "@shared/schema";
import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  content: Content;
}

export default function HeroSection({ content }: HeroSectionProps) {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-dark-900 via-dark-900/80 to-transparent z-10"></div>
      
      {/* Background image */}
      <div 
        className="absolute inset-0" 
        style={{
          backgroundImage: `url('${content.image}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      ></div>
      
      <div className="relative z-20 container mx-auto px-4 text-left max-w-2xl">
        <div className="animate-slide-up">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight" data-testid="text-hero-title">
            <span className="text-gold-400">Ramayana:</span><br />
            <span className="text-white">The Epic Journey</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed" data-testid="text-hero-description">
            Experience the timeless tale of dharma, devotion, and divine love in stunning cinematic glory
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href={`/watch/${content.id}`}>
              <Button 
                className="bg-gold-400 hover:bg-gold-600 text-dark-900 font-semibold py-4 px-8 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-gold-400/30"
                data-testid="button-watch-now"
              >
                <Play className="w-5 h-5 mr-2" />
                Watch Now
              </Button>
            </Link>
            <Button 
              variant="outline" 
              className="border-2 border-white/30 hover:border-gold-400 text-white hover:text-gold-400 font-semibold py-4 px-8 bg-[#181818]"
              data-testid="button-add-to-list"
            >
              <Plus className="w-5 h-5 mr-2" />
              Add to List
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
