import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all content
  app.get("/api/content", async (req, res) => {
    try {
      const content = await storage.getAllContent();
      res.json(content);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch content" });
    }
  });

  // Get content by ID
  app.get("/api/content/:id", async (req, res) => {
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

  // Get content by category
  app.get("/api/content/category/:category", async (req, res) => {
    try {
      const { category } = req.params;
      const content = await storage.getContentByCategory(category);
      res.json(content);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch content by category" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
