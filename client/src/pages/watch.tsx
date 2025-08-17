import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import { ArrowLeft, Play, Plus, Share2 } from "lucide-react";
import { type Content } from "@shared/schema";
import Navbar from "@/components/navbar";
import { Button } from "@/components/ui/button";

export default function Watch() {
  const [match, params] = useRoute("/watch/:id");
  const contentId = params?.id;

  const { data: content, isLoading } = useQuery<Content>({
    queryKey: ["/api/content", contentId],
    enabled: !!contentId,
  });

  const { data: allContent = [] } = useQuery<Content[]>({
    queryKey: ["/api/content"],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <div className="text-gold-400 text-xl">Loading content...</div>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-serif text-gold-400 mb-4">Content Not Found</h1>
          <Link href="/">
            <Button variant="outline" data-testid="button-home">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const relatedContent = allContent
    .filter(c => c.category === content.category && c.id !== content.id)
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-dark-900 text-white">
      <Navbar />
      
      <main className="pt-20">
        <div className="container mx-auto px-4 py-8">
          {/* Back Button */}
          <Link href="/">
            <Button 
              variant="ghost" 
              className="text-gold-400 hover:text-gold-600 mb-8"
              data-testid="button-back"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Home
            </Button>
          </Link>

          {/* Video Player Section */}
          <div className="bg-black rounded-xl overflow-hidden mb-8">
            <div className="aspect-video bg-gray-900 flex items-center justify-center relative">
              <video 
                className="w-full h-full object-cover" 
                controls 
                poster={content.image}
                data-testid="video-player"
              >
                <source src={content.videoUrl || undefined} type="video/mp4" />
                <p className="text-white">Your browser doesn't support HTML5 video.</p>
              </video>
            </div>
          </div>

          {/* Content Details */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h1 className="text-4xl font-serif font-bold text-gold-400 mb-4" data-testid="text-title">
                {content.title}
              </h1>
              <p className="text-lg text-gray-300 leading-relaxed mb-6" data-testid="text-description">
                {content.description}
              </p>
              
              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 mb-8">
                <Button className="bg-gold-400 hover:bg-gold-600 text-dark-900" data-testid="button-resume">
                  <Play className="w-4 h-4 mr-2" />
                  Resume Watching
                </Button>
                <Button variant="outline" className="border-gold-400 text-gold-400 hover:bg-gold-400 hover:text-dark-900 bg-[#181818]" data-testid="button-add-list">
                  <Plus className="w-4 h-4 mr-2" />
                  Add to My List
                </Button>
                <Button variant="outline" className="bg-[#181818]" data-testid="button-share">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
              </div>

              {/* Episode List */}
              <div className="bg-dark-800 rounded-xl p-6">
                <h3 className="text-xl font-serif font-semibold text-white mb-4">Episodes</h3>
                <div className="space-y-4">
                  {Array.from({ length: 3 }, (_, i) => (
                    <div key={i} className="flex items-center space-x-4 p-4 bg-dark-900 rounded-lg hover:bg-gray-800 transition-colors cursor-pointer" data-testid={`episode-${i + 1}`}>
                      <div className="w-16 h-12 bg-gray-700 rounded flex items-center justify-center text-gold-400 font-bold">
                        {i + 1}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-white">Episode {i + 1}</h4>
                        <p className="text-sm text-gray-400">Episode description goes here</p>
                      </div>
                      <span className="text-sm text-gray-500">45 min</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Content Poster */}
              <div className="bg-dark-800 rounded-xl p-6">
                <img 
                  src={content.image} 
                  alt={content.title} 
                  className="w-full rounded-lg mb-4"
                  data-testid="img-poster"
                />
                <div className="space-y-2 text-sm">
                  <p><span className="text-gray-400">Genre:</span> <span className="text-white" data-testid="text-genre">{content.category}</span></p>
                  <p><span className="text-gray-400">Duration:</span> <span className="text-white" data-testid="text-duration">{content.duration}</span></p>
                  <p><span className="text-gray-400">Language:</span> <span className="text-white" data-testid="text-language">{content.language}</span></p>
                  <p><span className="text-gray-400">Rating:</span> 
                    <span className="text-gold-400 ml-2" data-testid="text-rating">
                      {"★".repeat(content.rating || 0)}
                    </span>
                  </p>
                </div>
              </div>

              {/* Related Content */}
              {relatedContent.length > 0 && (
                <div className="bg-dark-800 rounded-xl p-6">
                  <h3 className="text-lg font-serif font-semibold text-white mb-4">More Like This</h3>
                  <div className="space-y-4">
                    {relatedContent.map((item) => (
                      <Link key={item.id} href={`/watch/${item.id}`}>
                        <div className="flex space-x-3 cursor-pointer hover:bg-dark-900 p-2 rounded-lg transition-colors" data-testid={`related-${item.id}`}>
                          <img 
                            src={item.image} 
                            alt={item.title} 
                            className="w-20 h-12 object-cover rounded"
                          />
                          <div className="flex-1">
                            <h4 className="font-medium text-white text-sm">{item.title}</h4>
                            <p className="text-xs text-gray-400">{item.category}</p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
