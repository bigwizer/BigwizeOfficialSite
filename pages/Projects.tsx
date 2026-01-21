
import React from 'react';
import { Server, Database, ArrowRight, Cpu, GitBranch, Network, Activity, Bot, Search, BrainCircuit, Sparkles, MessageSquare, Zap, Layers, Blocks, Share2 } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      {/* Page Header */}
      <div className="bg-white border-b border-slate-200 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-50 pattern-grid-lg opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl font-extrabold text-slate-900 sm:text-5xl">Success Stories</h1>
          <p className="mt-4 text-xl text-slate-600 max-w-2xl">
            Explore our recent success stories in Agentic AI, Generative Models, and enterprise modernization.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 space-y-24">
        
        {/* Success Story #01: Agentic AI & MCP */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 text-brand-600 font-bold tracking-wide uppercase text-sm mb-3">
              <Blocks className="h-4 w-4" />
              Success Story #01
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Autonomous Agentic Workflow & MCP Server</h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              Designed and deployed a sophisticated <strong>Agentic AI</strong> ecosystem using the <strong>Model Context Protocol (MCP)</strong>. This solution enabled AI agents to autonomously interface with internal databases, file systems, and third-party APIs to execute complex multi-step workflows without human intervention.
            </p>

            <div className="space-y-6 mb-8">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1 bg-white p-6 rounded-xl border border-slate-200 border-l-4 border-l-brand-500 shadow-sm">
                  <h3 className="text-slate-900 font-bold text-lg mb-2 flex items-center">
                    <Share2 className="h-5 w-5 mr-2 text-brand-600" />
                    MCP Server Implementation
                  </h3>
                  <p className="text-slate-600 text-sm mb-3">
                    Built a custom MCP server layer that standardized the context exchange between LLMs (Claude/GPT-4) and proprietary enterprise tools, ensuring secure and structured tool calling.
                  </p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-6">
                 <div className="flex-1 bg-white p-6 rounded-xl border border-slate-200 border-l-4 border-l-cyan-500 shadow-sm">
                  <h3 className="text-slate-900 font-bold text-lg mb-2 flex items-center">
                    <Bot className="h-5 w-5 mr-2 text-cyan-600" />
                    Multi-Agent Orchestration
                  </h3>
                  <p className="text-slate-600 text-sm mb-3">
                    Orchestrated a swarm of specialized agents (Researcher, Coder, Reviewer) that collaborate to solve complex problem statements autonomously.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-brand-50 to-white border border-brand-100 rounded-lg p-4 flex items-center justify-between shadow-sm">
              <div>
                <p className="text-brand-800 font-bold text-sm uppercase tracking-wide mb-1">Outcome</p>
                <p className="text-slate-700 text-sm font-medium">Reduced complex workflow execution time by 85% via autonomous tool use.</p>
              </div>
              <ArrowRight className="text-brand-600 h-6 w-6" />
            </div>
          </div>
          
          <div className="lg:col-span-5">
             <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 group">
              <img 
                src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1965&auto=format&fit=crop" 
                alt="Agentic AI Network Visualization" 
                className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
               <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6">
                <div className="inline-flex items-center bg-cyan-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide mb-2">
                  Agentic AI
                </div>
                <p className="text-white font-bold text-lg drop-shadow-sm">MCP & Autonomous Agents</p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-200"></div>
        
        {/* Success Story #02: Gen AI ChatBot */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 group">
              <img 
                src="https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop" 
                alt="AI Chatbot Interface" 
                className="w-full h-[450px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <div className="inline-flex items-center bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide mb-2">
                  Generative AI
                </div>
                <p className="text-white font-bold text-lg drop-shadow-sm">Enterprise Intelligent Assistant</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="flex items-center gap-3 text-purple-600 font-bold tracking-wide uppercase text-sm mb-3">
              <Bot className="h-4 w-4" />
              Success Story #02
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Next-Gen Customer Support Agent</h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              We engineered a context-aware AI agent utilizing Large Language Models (LLMs) and Retrieval-Augmented Generation (RAG) to automate 70% of customer support queries while maintaining a human-like conversational flow.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all">
                <BrainCircuit className="h-8 w-8 text-purple-600 mb-4" />
                <h3 className="text-slate-900 font-bold mb-2">RAG Architecture</h3>
                <p className="text-slate-600 text-sm">
                  Integrated vector databases to dynamically retrieve relevant company policies and product data, drastically reducing hallucinations.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all">
                <MessageSquare className="h-8 w-8 text-purple-600 mb-4" />
                <h3 className="text-slate-900 font-bold mb-2">Contextual Memory</h3>
                <p className="text-slate-600 text-sm">
                  Implemented long-term memory handling, allowing the bot to recall past interactions and user preferences for a personalized experience.
                </p>
              </div>
            </div>

            <ul className="space-y-3">
              <li className="flex items-center text-slate-700 text-sm font-medium">
                <Sparkles className="h-4 w-4 text-purple-500 mr-3" />
                Context-aware responses with 95% accuracy
              </li>
              <li className="flex items-center text-slate-700 text-sm font-medium">
                <Sparkles className="h-4 w-4 text-purple-500 mr-3" />
                Seamless handoff to human agents when required
              </li>
              <li className="flex items-center text-slate-700 text-sm font-medium">
                <Sparkles className="h-4 w-4 text-purple-500 mr-3" />
                Multi-language support for global operations
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-200"></div>

        {/* Success Story #03: Search Engine */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
           <div className="lg:col-span-7">
            <div className="flex items-center gap-3 text-indigo-600 font-bold tracking-wide uppercase text-sm mb-3">
              <Search className="h-4 w-4" />
              Success Story #03
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Semantic Enterprise Search Engine</h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              Developed a cognitive search engine for a knowledge-heavy enterprise, moving beyond keyword matching to semantic understanding. This allows users to find documents based on intent and meaning, even if specific keywords are missing.
            </p>

            <div className="space-y-6 mb-8">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1 bg-white p-6 rounded-xl border border-slate-200 border-l-4 border-l-indigo-500 shadow-sm">
                  <h3 className="text-slate-900 font-bold text-lg mb-2 flex items-center">
                    <Layers className="h-5 w-5 mr-2 text-indigo-600" />
                    Vector Embeddings
                  </h3>
                  <p className="text-slate-600 text-sm mb-3">
                    Converted millions of documents into high-dimensional vector embeddings to enable semantic similarity search using state-of-the-art models.
                  </p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-6">
                 <div className="flex-1 bg-white p-6 rounded-xl border border-slate-200 border-l-4 border-l-blue-500 shadow-sm">
                  <h3 className="text-slate-900 font-bold text-lg mb-2 flex items-center">
                    <Zap className="h-5 w-5 mr-2 text-blue-600" />
                    Hybrid Search Strategy
                  </h3>
                  <p className="text-slate-600 text-sm mb-3">
                    Combined classic keyword search (BM25) with dense vector search to capture both exact matches and conceptual nuances.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-indigo-50 to-white border border-indigo-100 rounded-lg p-4 flex items-center justify-between shadow-sm">
              <div>
                <p className="text-indigo-800 font-bold text-sm uppercase tracking-wide mb-1">Impact</p>
                <p className="text-slate-700 text-sm font-medium">Reduced information retrieval time by 60%.</p>
              </div>
              <ArrowRight className="text-indigo-600 h-6 w-6" />
            </div>
          </div>
          
          <div className="lg:col-span-5">
             <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 group">
              <img 
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop" 
                alt="Semantic Search Visualization" 
                className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
               <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6">
                <div className="inline-flex items-center bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide mb-2">
                  AI Search
                </div>
                <p className="text-white font-bold text-lg drop-shadow-sm">Cognitive Search Platform</p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-200"></div>

        {/* Project 4: Migration (Formerly 3) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 group">
              <img 
                src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2034&auto=format&fit=crop" 
                alt="Server Infrastructure" 
                className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <div className="inline-flex items-center bg-brand-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide mb-2">
                  Architecture
                </div>
                <p className="text-white font-bold text-lg drop-shadow-sm">Enterprise Cloud Transformation</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="flex items-center gap-3 text-brand-600 font-bold tracking-wide uppercase text-sm mb-3">
              <GitBranch className="h-4 w-4" />
              Success Story #04
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Monolith to Microservices Migration</h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              We successfully transformed a legacy monolithic enterprise application into a scalable, resilient microservices architecture. This modernization initiative eliminated single points of failure and significantly improved deployment velocity.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all">
                <Network className="h-8 w-8 text-brand-600 mb-4" />
                <h3 className="text-slate-900 font-bold mb-2">API Gateway Implementation</h3>
                <p className="text-slate-600 text-sm">
                  Implemented a centralized API Gateway to handle routing, authentication, and rate limiting, serving as the secure front door for all microservices.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all">
                <Server className="h-8 w-8 text-brand-600 mb-4" />
                <h3 className="text-slate-900 font-bold mb-2">Kafka Message Broker</h3>
                <p className="text-slate-600 text-sm">
                  Integrated Apache Kafka to enable asynchronous, event-driven communication between services, ensuring data consistency and high throughput.
                </p>
              </div>
            </div>

            <ul className="space-y-3">
              <li className="flex items-center text-slate-700 text-sm font-medium">
                <div className="h-1.5 w-1.5 rounded-full bg-brand-500 mr-3"></div>
                Decoupled services allowing independent scaling
              </li>
              <li className="flex items-center text-slate-700 text-sm font-medium">
                <div className="h-1.5 w-1.5 rounded-full bg-brand-500 mr-3"></div>
                Fault isolation preventing system-wide outages
              </li>
              <li className="flex items-center text-slate-700 text-sm font-medium">
                <div className="h-1.5 w-1.5 rounded-full bg-brand-500 mr-3"></div>
                Streamlined CI/CD pipelines for faster time-to-market
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-200"></div>

        {/* Project 5: Optimization (Formerly 4) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 text-accent-600 font-bold tracking-wide uppercase text-sm mb-3">
              <Cpu className="h-4 w-4" />
              Success Story #05
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">High-Performance Engineering</h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              A critical financial application was suffering from high latency and frequent crashes. Our team conducted a deep-dive performance audit and implemented comprehensive optimizations across the database and application layers.
            </p>

            <div className="space-y-6 mb-8">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1 bg-white p-6 rounded-xl border border-slate-200 border-l-4 border-l-accent-500 shadow-sm">
                  <h3 className="text-slate-900 font-bold text-lg mb-2 flex items-center">
                    <Database className="h-5 w-5 mr-2 text-accent-600" />
                    SQL Server Optimization
                  </h3>
                  <p className="text-slate-600 text-sm mb-3">
                    Resolved bottlenecks by analyzing execution plans, optimizing complex queries, and restructuring indexes.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded border border-slate-200 font-medium">Deadlock Resolution</span>
                    <span className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded border border-slate-200 font-medium">Index Tuning</span>
                    <span className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded border border-slate-200 font-medium">Query Plan Analysis</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-6">
                 <div className="flex-1 bg-white p-6 rounded-xl border border-slate-200 border-l-4 border-l-blue-500 shadow-sm">
                  <h3 className="text-slate-900 font-bold text-lg mb-2 flex items-center">
                    <Activity className="h-5 w-5 mr-2 text-blue-600" />
                    Application Level Optimization
                  </h3>
                  <p className="text-slate-600 text-sm mb-3">
                    Identified and fixed severe memory leaks in the managed code backend that were causing periodic server restarts.
                  </p>
                   <div className="flex flex-wrap gap-2">
                    <span className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded border border-slate-200 font-medium">Memory Profiling</span>
                    <span className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded border border-slate-200 font-medium">Garbage Collection</span>
                    <span className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded border border-slate-200 font-medium">Caching Strategy</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-brand-50 to-white border border-brand-100 rounded-lg p-4 flex items-center justify-between shadow-sm">
              <div>
                <p className="text-brand-800 font-bold text-sm uppercase tracking-wide mb-1">Result</p>
                <p className="text-slate-700 text-sm font-medium">Achieved sub-second response times and zero memory-related crashes.</p>
              </div>
              <ArrowRight className="text-brand-600 h-6 w-6" />
            </div>
          </div>
          
          <div className="lg:col-span-5">
             <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 group">
              <img 
                src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop" 
                alt="Code Optimization" 
                className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
               <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6">
                <div className="inline-flex items-center bg-accent-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide mb-2">
                  Performance
                </div>
                <p className="text-white font-bold text-lg drop-shadow-sm">System Optimization</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Projects;
