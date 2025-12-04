import React, { useState, useRef } from "react";
import { GoogleGenAI, Type } from "@google/genai";
import {
  BookOpen,
  RefreshCw,
  Send,
  ChevronRight,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Lightbulb,
  Mic,
  Square,
  Loader2,
  GraduationCap,
  XCircle,
  ArrowRight,
  BarChart3,
} from "lucide-react";

// --- TIPOS ESENCIALES ---

type AppState =
  | "TOPIC_SELECTION"
  | "GENERATING_IMAGE"
  | "DESCRIBING"
  | "ANALYZING"
  | "FEEDBACK";

interface Topic {
  id: string;
  title: string;
  description: string;
  icon: string;
  vocabulary: string[];
}

interface FeedbackResponse {
  grammarCorrections: { error: string; correction: string; explanation: string }[];
  vocabularySuggestions: string[];
  coherenceCheck: string;
  score: number;
  scoreBreakdown: { grammar: number; vocabulary: number; coherence: number };
  generalAdvice: string;
}

// --- CONSTANTES ---

const TOPICS: Topic[] = [
  {
    id: "environment",
    title: "El Medio Ambiente",
    description:
      "Problemas ecológicos, reciclaje, cambio climático y naturaleza.",
    icon: "🌍",
    vocabulary: [
      "Sostenibilidad",
      "Contaminación",
      "Reciclaje",
      "Energías renovables",
      "Cambio climático",
      "Biodiversidad",
      "Residuos",
    ],
  },
  {
    id: "technology",
    title: "Nuevas Tecnologías",
    description:
      "El impacto de internet, móviles, redes sociales y el futuro.",
    icon: "💻",
    vocabulary: [
      "Inteligencia artificial",
      "Digitalización",
      "Redes sociales",
      "Dispositivo",
      "Automatización",
      "Ciberseguridad",
      "Innovación",
    ],
  },
  {
    id: "health",
    title: "Salud y Bienestar",
    description: "Estilos de vida, deporte, alimentación y medicina.",
    icon: "🏥",
    vocabulary: [
      "Dieta equilibrada",
      "Sedentarismo",
      "Bienestar mental",
      "Hábitos saludables",
      "Prevención",
      "Sistema sanitario",
      "Ejercicio físico",
    ],
  },
  {
    id: "work",
    title: "El Mundo Laboral",
    description:
      "Entrevistas, tele
