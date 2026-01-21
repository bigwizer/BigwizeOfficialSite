import { 
  Code2, 
  CloudCog, 
  BrainCircuit, 
  Users2, 
  ShieldCheck, 
  LayoutTemplate, 
} from 'lucide-react';
import { ServiceItem, ContactInfo } from './types';

export const CONTACT_INFO: ContactInfo = {
  email: "info@bigwize.com",
  phone: "+91-921-713-2305",
  linkedin: "https://www.linkedin.com/company/bigwizesolutions",
  youtube: "https://youtube.com/@bigwize-dummy"
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    title: "Software Development",
    icon: Code2,
    description: "Building robust, scalable applications tailored to your business needs.",
    details: [
      "Microsoft technologies for Web Application",
      "Angular & React Development",
      "PHP technologies",
      "API development and integration",
      "Legacy system modernization",
      "Agile and Scrum methodologies"
    ]
  },
  {
    title: "Cloud Services",
    icon: CloudCog,
    description: "Future-proof cloud architecture and automation solutions.",
    details: [
      "Scalable cloud architecture & automation",
      "AWS and Azure cloud architecture",
      "Microservices design and implementation",
      "Container orchestration (Docker, Kubernetes)",
      "CI/CD pipeline setup and automation"
    ]
  },
  {
    title: "Generative AI solutions",
    icon: BrainCircuit,
    description: "Empowering businesses with intelligent insights and automation.",
    details: [
      "Generative AI application using RAG",
      "Agentic Application & Workflows",
      "Low Code No Code Automation (n8n, Make.com)",
      "Large Language Model (LLM) Integration",
      "Custom LLM Fine-tuning",
      "Data analytics and insights",
      "AI-driven automation"
    ]
  },
  {
    title: "IT Consulting & Support",
    icon: Users2,
    description: "Strategic guidance and round-the-clock technical support.",
    details: [
      "Technology roadmap planning",
      "Architecture consultation",
      "Team augmentation and staffing",
      "Technical training and mentoring",
      "24/7 technical support",
      "Performance optimization consulting"
    ]
  },
  {
    title: "Secure SDLC & Compliance",
    icon: ShieldCheck,
    description: "Ensuring security is built-in, not bolted on.",
    details: [
      "Secure Software Development Lifecycle (SDLC)",
      "Security architecture design",
      "Vulnerability assessment and remediation",
      "Compliance frameworks (ISO 27001, CRA, NIS2)",
      "DevSecOps implementation",
      "Security audits and penetration testing"
    ]
  },
  {
    title: "Software Architecture",
    icon: LayoutTemplate,
    description: "Designing high-performance systems for the modern era.",
    details: [
      "Cloud-ready, scalable system design",
      "Database design & performance tuning",
      "Solving complex technical challenges",
      "End-to-end observability (Prometheus, Kafka, ELK Stack)",
      "Azure Monitor integration"
    ]
  }
];