import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.get(api.projects.list.path, async (req, res) => {
    const projects = await storage.getProjects();
    res.json(projects);
  });

  app.get(api.projects.get.path, async (req, res) => {
    const project = await storage.getProject(Number(req.params.id));
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.json(project);
  });

  app.post(api.projects.create.path, async (req, res) => {
    try {
      const input = api.projects.create.input.parse(req.body);
      const project = await storage.createProject(input);
      res.status(201).json(project);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.post(api.messages.create.path, async (req, res) => {
    try {
      const input = api.messages.create.input.parse(req.body);
      const message = await storage.createMessage(input);
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Seed data if empty
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingProjects = await storage.getProjects();
  if (existingProjects.length === 0) {
    await storage.createProject({
      title: "Neon Cyberdeck",
      description: "A futuristic 3D dashboard built with React Three Fiber and WebGL.",
      imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b",
      tags: ["React", "Three.js", "WebGL", "Cyberpunk"],
      demoUrl: "https://example.com",
      githubUrl: "https://github.com",
      featured: true
    });
    
    await storage.createProject({
      title: "HoloStream",
      description: "Real-time holographic video streaming platform concept.",
      imageUrl: "https://images.unsplash.com/photo-1535378437327-1e64d7c00e12",
      tags: ["Next.js", "WebRTC", "Shaders"],
      demoUrl: "https://example.com",
      githubUrl: "https://github.com",
      featured: true
    });
    
    await storage.createProject({
      title: "SynthWave Audio",
      description: "Browser-based synthesizer with reactive audio visualizers.",
      imageUrl: "https://images.unsplash.com/photo-1558470598-a5dda9640f6b",
      tags: ["Web Audio API", "Canvas", "TypeScript"],
      demoUrl: "https://example.com",
      githubUrl: "https://github.com",
      featured: false
    });
  }
}
