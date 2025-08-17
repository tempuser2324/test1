import { type Content } from "@shared/schema";
import ContentCard from "./content-card";

interface ContentCarouselProps {
  title: string;
  content: Content[];
  "data-testid"?: string;
}

export default function ContentCarousel({ title, content, "data-testid": testId }: ContentCarouselProps) {
  return (
    <section className="animate-slide-up" data-testid={testId}>
      <h2 className="text-3xl font-serif font-bold text-gold-400 mb-8" data-testid={`text-${testId}-title`}>
        {title}
      </h2>
      <div className="carousel flex space-x-6 overflow-x-auto pb-4" data-testid={`carousel-${testId}`}>
        {content.map((item) => (
          <ContentCard key={item.id} content={item} />
        ))}
      </div>
    </section>
  );
}
