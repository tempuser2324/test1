// server/index.ts
import express2 from "express";

// server/routes.ts
import { createServer } from "http";

// server/storage.ts
import { randomUUID } from "crypto";
var MemStorage = class {
  users;
  content;
  constructor() {
    this.users = /* @__PURE__ */ new Map();
    this.content = /* @__PURE__ */ new Map();
    this.initializeContent();
  }
  initializeContent() {
    const initialContent = [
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
        episodes: 8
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
        episodes: 12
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
        episodes: 6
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
        episodes: 10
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
        episodes: 15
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
        episodes: 8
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
        episodes: 10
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
        episodes: 12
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
        episodes: 6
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
        episodes: 20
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
        episodes: 25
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
        episodes: 15
      }
    ];
    initialContent.forEach((content) => {
      this.content.set(content.id, content);
    });
  }
  async getUser(id) {
    return this.users.get(id);
  }
  async getUserByUsername(username) {
    return Array.from(this.users.values()).find(
      (user) => user.username === username
    );
  }
  async createUser(insertUser) {
    const id = randomUUID();
    const user = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }
  async getAllContent() {
    return Array.from(this.content.values());
  }
  async getContentById(id) {
    return this.content.get(id);
  }
  async getContentByCategory(category) {
    return Array.from(this.content.values()).filter(
      (content) => content.category === category
    );
  }
  async createContent(insertContent) {
    const content = {
      ...insertContent,
      videoUrl: insertContent.videoUrl ?? null,
      duration: insertContent.duration ?? null,
      language: insertContent.language ?? null,
      rating: insertContent.rating ?? null,
      episodes: insertContent.episodes ?? null
    };
    this.content.set(content.id, content);
    return content;
  }
};
var storage = new MemStorage();

// server/routes.ts
async function registerRoutes(app2) {
  app2.get("/api/content", async (req, res) => {
    try {
      const content = await storage.getAllContent();
      res.json(content);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch content" });
    }
  });
  app2.get("/api/content/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const content = await storage.getContentById(id);
      if (!content) {
        return res.status(404).json({ message: "Content not found" });
      }
      res.json(content);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch content" });
    }
  });
  app2.get("/api/content/category/:category", async (req, res) => {
    try {
      const { category } = req.params;
      const content = await storage.getContentByCategory(category);
      res.json(content);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch content by category" });
    }
  });
  const httpServer = createServer(app2);
  return httpServer;
}

// server/vite.ts
import express from "express";
import fs from "fs";
import path2 from "path";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      )
    ] : []
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets")
    }
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"]
    }
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path2.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app2) {
  const distPath = path2.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path2.resolve(distPath, "index.html"));
  });
}

// server/index.ts
var app = express2();
app.use(express2.json());
app.use(express2.urlencoded({ extended: false }));
app.use("/attached_assets", express2.static("./attached_assets"));
app.use((req, res, next) => {
  const start = Date.now();
  const path3 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path3.startsWith("/api")) {
      let logLine = `${req.method} ${path3} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
(async () => {
  const server = await registerRoutes(app);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const port = parseInt(process.env.PORT || "5000", 10);
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true
  }, () => {
    log(`serving on port ${port}`);
  });
})();
