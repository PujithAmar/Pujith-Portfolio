import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { db } from "./db";
import { projects, resources } from "@shared/schema";
import { sendContactNotification } from "./email";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.projects.list.path, async (req, res) => {
    const data = await storage.getProjects();
    res.json(data);
  });

  app.get(api.projects.get.path, async (req, res) => {
    const project = await storage.getProject(Number(req.params.id));
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.json(project);
  });

  app.get(api.resources.list.path, async (req, res) => {
    const data = await storage.getResources();
    res.json(data);
  });

  app.post(api.messages.create.path, async (req, res) => {
    try {
      const input = api.messages.create.input.parse(req.body);
      const message = await storage.createMessage(input);
      await sendContactNotification(input, {
        apiKey: process.env.RESEND_API_KEY,
        toEmail: process.env.CONTACT_NOTIFY_EMAIL,
        fromEmail: process.env.RESEND_FROM_EMAIL,
      });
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

  // Seed the database with some example data if it's empty
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  try {
    const existingProjects = await storage.getProjects();
    if (existingProjects.length === 0) {
      await db.insert(projects).values([
        {
          title: "Deep Learning for NLP",
          technique: "Transformers",
          description: "An advanced language model capable of semantic understanding and translation.",
          problemStatement: "Bridging the gap in automated real-time translation for low-resource languages.",
          methodology: "Fine-tuned a pre-trained BERT model on a custom dataset using distributed training.",
          techStack: "Python, PyTorch, HuggingFace, AWS",
          role: "Lead Machine Learning Engineer",
          impact: "Achieved a 15% increase in BLEU score and reduced inference latency by 20%.",
          linkDemo: "https://demo.example.com",
          linkGithub: "https://github.com/example/nlp-project",
          imageUrl: "thumbnail1.png"
        },
        {
          title: "Skill Bridge Ai",
          technique: "RAG & Vector Search",
          description: "AI-Powered Resume & Placement Assistant.",
          problemStatement: "Traditional ATS tools lack contextual resume-job matching, personalized skill gap analysis, and targeted interview preparation.",
          methodology: "Engineered a RAG-based AI platform using 384-dimensional embeddings, HNSW indexing, and cosine similarity for semantic retrieval and LLM-powered candidate evaluation.",
          techStack: "Python, FastAPI, React, Tailwind CSS, Endee Vector Database, Groq API, RAG, FastEmbed, Supabase",
          role: "AI & Full-Stack Developer",
          impact: "• Automated resume-to-job description matching with explainable compatibility scores (0–100).\n• Enabled semantic skill gap identification and personalized improvement recommendations.\n• Generated role-specific technical and HR interview questions.",
          linkDemo: "https://skillbridge-pujith.netlify.app",
          linkGithub: "https://github.com/PujithAmar/Endee_Project26",
          imageUrl: "thumbnail2.png"
        },
        {
          title: "Zigrus",
          technique: "Big Data & Apache Hive",
          description: "Zomato restaurant analytics over Apache Hive.",
          problemStatement: "To analyze Zomato restaurant data and identify trends in ratings, cuisines, pricing, locations, and customer preferences using Big Data technologies.",
          methodology: "The project collects 7,105 Zomato restaurant records and processes them through an ETL pipeline. The processed data is stored in Apache Hive on HDFS and analyzed using HiveQL queries. The results are presented through an interactive dashboard with charts, statistics, and searchable restaurant records.",
          techStack: "React 19, Vite, TypeScript, Tailwind CSS, Recharts, Node.js, Apache Hive, Hadoop HDFS, HiveQL, Docker Compose, Vitest, ESLint",
          role: "Big Data & Full-Stack Developer",
          impact: "• Analyzed 7,105 restaurant records.\n• Developed 8 interactive visualization panels.\n• Identified popular cuisines and top-rated restaurants.\n• Analyzed pricing, ratings, and ordering preferences.\n• Enabled custom HiveQL queries.",
          linkDemo: "https://zigrus.pujiths.workers.dev",
          linkGithub: "https://github.com/PujithAmar/Zigrus2BigData",
          imageUrl: "thumbnail3.png"
        },
        {
          title: "Predictive Maintenance System",
          technique: "Time-Series Forecasting",
          description: "Industrial IoT solution to predict equipment failure before it happens.",
          problemStatement: "Unexpected machine downtime costs millions in manufacturing.",
          methodology: "Utilized LSTM networks on sensor telemetry data.",
          techStack: "Python, Keras, Scikit-Learn, Azure ML",
          role: "Data Scientist",
          impact: "Predicted failures 48 hours in advance with 92% accuracy.",
          linkDemo: "https://demo.example.com",
          linkGithub: "https://github.com/example/predictive-maint",
          imageUrl: "thumbnail4.png"
        },
        {
          title: "Explainable AI Dashboard",
          technique: "SHAP/LIME",
          description: "An interactive dashboard revealing the inner workings of black-box models.",
          problemStatement: "Lack of trust in AI models in finance and healthcare.",
          methodology: "Integrated SHAP and LIME to generate local and global feature importance metrics.",
          techStack: "Python, Streamlit, XGBoost, D3.js",
          role: "Full-Stack AI Developer",
          impact: "Increased stakeholder adoption of ML solutions by 30%.",
          linkDemo: "https://demo.example.com",
          linkGithub: "https://github.com/example/xai-dashboard",
          imageUrl: "thumbnail5.png"
        }
      ]);
    }

    const existingResources = await storage.getResources();
    if (existingResources.length === 0) {
      await db.insert(resources).values([
        {
          title: "Research Paper",
          category: "Research Paper",
          url: "https://guilty-aqua-9ursmkng.edgeone.dev",
          description: "A Review of Deep Learning and Machine Learning Architectures for Real-Time Animal-Vehicle Collision Avoidance Systems."
        },
        {
          title: "Hugging Face Course",
          category: "Online Course",
          url: "https://huggingface.co/course/",
          description: "Excellent resource for learning NLP and working with open-source models."
        },
        {
          title: "Papers with Code",
          category: "Platform",
          url: "https://paperswithcode.com/",
          description: "The latest ML research combined with the code to implement it."
        },
        {
          title: "A Comprehensive Review of Model",
          category: "Essential Library",
          url: "https://mindreserchpaper.linkyhost.page",
          description: "Early Prediction of Childhood Trauma, Stress, Anxiety, and Depression via Machine Learning"
        }
      ]);
    }
  } catch (error) {
    console.error("Failed to seed database:", error);
  }
}
