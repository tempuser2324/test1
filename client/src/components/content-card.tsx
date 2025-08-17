import { Link } from "wouter";
import { type Content } from "@shared/schema";

interface ContentCardProps {
  content: Content;
}

export default function ContentCard({ content }: ContentCardProps) {
  return (
    <Link href={`/watch/${content.id}`}>
      <div 
        className="flex-none w-80 bg-dark-800 rounded-xl overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl gold-shadow-hover"
        data-testid={`card-${content.id}`}
      >
        <img 
          src={content.image} 
          alt={content.title} 
          className="w-full h-48 object-cover"
          data-testid={`img-${content.id}`}
        />
        <div className="p-6">
          <h3 className="text-xl font-serif font-semibold text-white mb-2" data-testid={`text-${content.id}-title`}>
            {content.title}
          </h3>
          <p className="text-gray-400 text-sm" data-testid={`text-${content.id}-description`}>
            {content.description}
          </p>
        </div>
      </div>
    </Link>
  );
}
