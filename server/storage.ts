import { db } from "./db";
import {
  projects,
  messages,
  type InsertProject,
  type InsertMessage,
  type Project,
  type Message
} from "@shared/schema";
import { eq, desc } from "drizzle-orm";

type PrivateProject = Project & { id: number };
type PrivateMessage = Message & { id: number };

export interface IStorage {
  getProjects(): Promise<Project[]>;
  getProject(id: number): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  createMessage(message: InsertMessage): Promise<Message>;
}

export class DatabaseStorage implements IStorage {
  async getProjects(): Promise<Project[]> {
    return await db.select().from(projects).orderBy(desc(projects.id));
  }

  async getProject(id: number): Promise<Project | undefined> {
    const [project] = await db.select().from(projects).where(eq(projects.id, id));
    return project;
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const [project] = await db.insert(projects).values(insertProject).returning();
    return project;
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const [message] = await db.insert(messages).values(insertMessage).returning();
    return message;
  }
}

export class MemStorage implements IStorage {
  private projects: PrivateProject[];
  private messages: PrivateMessage[];
  private projectId: number;
  private messageId: number;

  constructor() {
    this.projects = [];
    this.messages = [];
    this.projectId = 1;
    this.messageId = 1;
    this.initializeData();
  }

  private initializeData() {
    this.projects.push(
      {
        id: this.projectId++,
        title: "Neon Cyberdeck",
        description: "A futuristic 3D dashboard built with React Three Fiber and WebGL.",
        imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b",
        tags: ["React", "Three.js", "WebGL", "Cyberpunk"],
        demoUrl: "https://example.com",
        githubUrl: "https://github.com",
        featured: true,
        createdAt: new Date()
      },
      {
        id: this.projectId++,
        title: "HoloStream",
        description: "Real-time holographic video streaming platform concept.",
        imageUrl: "https://images.unsplash.com/photo-1535378437327-1e64d7c00e12",
        tags: ["Next.js", "WebRTC", "Shaders"],
        demoUrl: "https://example.com",
        githubUrl: "https://github.com",
        featured: true,
        createdAt: new Date()
      },
      {
        id: this.projectId++,
        title: "SynthWave Audio",
        description: "Browser-based synthesizer with reactive audio visualizers.",
        imageUrl: "https://images.unsplash.com/photo-1558470598-a5dda9640f6b",
        tags: ["Web Audio API", "Canvas", "TypeScript"],
        demoUrl: "https://example.com",
        githubUrl: "https://github.com",
        featured: false,
        createdAt: new Date()
      }
    );
  }

  async getProjects(): Promise<Project[]> {
    return this.projects.sort((a, b) => b.id - a.id);
  }

  async getProject(id: number): Promise<Project | undefined> {
    return this.projects.find((p) => p.id === id);
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const project: PrivateProject = {
      ...insertProject,
      id: this.projectId++,
      createdAt: new Date(),
      demoUrl: insertProject.demoUrl ?? null,
      githubUrl: insertProject.githubUrl ?? null,
      featured: insertProject.featured ?? false
    };
    this.projects.push(project);
    return project;
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const message: PrivateMessage = {
      ...insertMessage,
      id: this.messageId++,
      createdAt: new Date()
    };
    this.messages.push(message);
    return message;
  }
}

export const storage = process.env.DATABASE_URL ? new DatabaseStorage() : new MemStorage();
