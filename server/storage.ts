import { type User, type InsertUser, type Content, type InsertContent } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getAllContent(): Promise<Content[]>;
  getContentById(id: string): Promise<Content | undefined>;
  getContentByCategory(category: string): Promise<Content[]>;
  createContent(content: InsertContent): Promise<Content>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private content: Map<string, Content>;

  constructor() {
    this.users = new Map();
    this.content = new Map();
    this.initializeContent();
  }

  private initializeContent() {
    const initialContent: Content[] = [
      {
        id: "ramayana",
        title: "Ramayana: The Epic Journey",
        description: "Experience the timeless tale of dharma, devotion, and divine love. Follow Prince Rama's journey through exile, the abduction of Sita, and the epic battle against the demon king Ravana. This cinematic adaptation brings to life the moral and spiritual lessons that have guided humanity for millennia.",
        image: "/attached_assets/generated_images/Lord_Rama_epic_portrait_40dc42be.png",
        category: "Epic Tales",
        videoUrl: "/videos/ramayana.mp4",
        duration: "8 Episodes",
        language: "Hindi, Sanskrit",
        rating: 5,
        episodes: 8,
      },
      {
        id: "mahabharata",
        title: "Mahabharata",
        description: "The great war and the lessons of dharma through generations",
        image: "/attached_assets/generated_images/Mahabharata_war_battlefield_scene_7c0f6821.png",
        category: "Epic Tales",
        videoUrl: "/videos/mahabharata.mp4",
        duration: "12 Episodes",
        language: "Hindi",
        rating: 5,
        episodes: 12,
      },
      {
        id: "bhagavad-gita",
        title: "Bhagavad Gita Stories",
        description: "Divine wisdom and philosophical teachings through narrative",
        image: "/attached_assets/generated_images/Krishna_Bhagavad_Gita_discourse_42f11c23.png",
        category: "Epic Tales",
        videoUrl: "/videos/bhagavad-gita.mp4",
        duration: "6 Episodes",
        language: "Hindi, Sanskrit",
        rating: 5,
        episodes: 6,
      },
      {
        id: "puranas",
        title: "Puranic Tales",
        description: "Ancient stories of creation, preservation, and transformation",
        image: "/attached_assets/generated_images/Puranic_tales_ancient_manuscript_306d0331.png",
        category: "Epic Tales",
        videoUrl: "/videos/puranas.mp4",
        duration: "10 Episodes",
        language: "Hindi",
        rating: 4,
        episodes: 10,
      },
      {
        id: "krishna-leelas",
        title: "Krishna Leelas",
        description: "Divine plays and miraculous tales of Lord Krishna",
        image: "/attached_assets/generated_images/Krishna_Leelas_pastoral_scene_80adc6f9.png",
        category: "Divine Legends",
        videoUrl: "/videos/krishna-leelas.mp4",
        duration: "15 Episodes",
        language: "Hindi",
        rating: 5,
        episodes: 15,
      },
      {
        id: "shiva-stories",
        title: "Shiva Stories",
        description: "Tales of the cosmic dancer and destroyer of evil",
        image: "/attached_assets/generated_images/Shiva_Nataraja_cosmic_dance_465ec136.png",
        category: "Divine Legends",
        videoUrl: "/videos/shiva-stories.mp4",
        duration: "8 Episodes",
        language: "Hindi",
        rating: 5,
        episodes: 8,
      },
      {
        id: "vishnu-avatars",
        title: "Vishnu Avatars",
        description: "The ten incarnations and their divine missions",
        image: "/attached_assets/generated_images/Vishnu_ten_avatars_mandala_f705121e.png",
        category: "Divine Legends",
        videoUrl: "/videos/vishnu-avatars.mp4",
        duration: "10 Episodes",
        language: "Hindi",
        rating: 5,
        episodes: 10,
      },
      {
        id: "devi-stories",
        title: "Devi Stories",
        description: "The divine feminine power and her manifestations",
        image: "/attached_assets/generated_images/Goddess_Durga_defeating_demon_c737c5d1.png",
        category: "Divine Legends",
        videoUrl: "/videos/devi-stories.mp4",
        duration: "12 Episodes",
        language: "Hindi",
        rating: 5,
        episodes: 12,
      },
      {
        id: "kalidasa",
        title: "Kalidasa Adaptations",
        description: "Timeless poetry and drama from the Shakespeare of Sanskrit",
        image: "/attached_assets/generated_images/Kalidasa_court_poetry_recital_c673e31e.png",
        category: "Cultural Classics",
        videoUrl: "/videos/kalidasa.mp4",
        duration: "6 Episodes",
        language: "Sanskrit, Hindi",
        rating: 4,
        episodes: 6,
      },
      {
        id: "panchatantra",
        title: "Panchatantra Animations",
        description: "Moral tales through animal fables and wisdom stories",
        image: "/attached_assets/generated_images/Panchatantra_animal_wisdom_gathering_cd6c2382.png",
        category: "Cultural Classics",
        videoUrl: "/videos/panchatantra.mp4",
        duration: "20 Episodes",
        language: "Hindi",
        rating: 4,
        episodes: 20,
      },
      {
        id: "folk-tales",
        title: "Folk Tales",
        description: "Regional stories passed down through generations",
        image: "/attached_assets/generated_images/Folk_tales_village_storytelling_e5eb956c.png",
        category: "Cultural Classics",
        videoUrl: "/videos/folk-tales.mp4",
        duration: "25 Episodes",
        language: "Hindi",
        rating: 4,
        episodes: 25,
      },
      {
        id: "akbar-birbal",
        title: "Akbar Birbal",
        description: "Witty tales of wisdom and clever problem-solving",
        image: "/attached_assets/generated_images/Akbar_Birbal_court_wisdom_3cd5cf02.png",
        category: "Cultural Classics",
        videoUrl: "/videos/akbar-birbal.mp4",
        duration: "15 Episodes",
        language: "Hindi",
        rating: 4,
        episodes: 15,
      },
    ];

    initialContent.forEach(content => {
      this.content.set(content.id, content);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllContent(): Promise<Content[]> {
    return Array.from(this.content.values());
  }

  async getContentById(id: string): Promise<Content | undefined> {
    return this.content.get(id);
  }

  async getContentByCategory(category: string): Promise<Content[]> {
    return Array.from(this.content.values()).filter(
      (content) => content.category === category
    );
  }

  async createContent(insertContent: InsertContent): Promise<Content> {
    const content: Content = {
      ...insertContent,
      videoUrl: insertContent.videoUrl ?? null,
      duration: insertContent.duration ?? null,
      language: insertContent.language ?? null,
      rating: insertContent.rating ?? null,
      episodes: insertContent.episodes ?? null,
    };
    this.content.set(content.id, content);
    return content;
  }
}

export const storage = new MemStorage();
