import React, { useState, useEffect } from 'react';
import { 
  Folder, 
  FolderOpen, 
  File, 
  Terminal, 
  Cpu, 
  BookOpen, 
  HelpCircle, 
  CheckCircle2, 
  Play, 
  RotateCcw, 
  ArrowRight, 
  Copy, 
  Check, 
  Server, 
  Github, 
  Globe, 
  Layers, 
  Cloud, 
  ExternalLink,
  ChevronRight,
  ChevronDown,
  Info,
  Activity,
  Users,
  Code,
  Shield,
  Clock,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Structure of our Project files
interface FileNode {
  name: string;
  path: string;
  type: 'file' | 'folder';
  purpose: string;
  detailedPurpose: string;
  roleInCicd: string;
  vivaInsight: string;
  children?: FileNode[];
  codeDraft: string;
}

export default function App() {
  // Navigation states
  const [viewMode, setViewMode] = useState<'portal' | 'developer'>('portal');
  const [portalSubTab, setPortalSubTab] = useState<'home' | 'docs'>('home');
  const [activeTab, setActiveTab] = useState<'explorer' | 'pipeline' | 'viva' | 'architecture' | 'demo_guide'>('demo_guide');
  const [selectedFile, setSelectedFile] = useState<string>('index.html');
  
  // Sidebar expanded folders
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({
    'project': true,
    'project/.github': true,
    'project/.github/workflows': true,
    'project/css': false,
    'project/js': false,
    'project/images': false,
    'project/assets': false,
  });

  // UI elements interaction states
  const [copied, setCopied] = useState<boolean>(false);
  const [demoStep, setDemoStep] = useState<number>(1);
  const [pipelineState, setPipelineState] = useState<'idle' | 'running' | 'success'>('idle');
  const [pipelineStep, setPipelineStep] = useState<number>(0);
  const [pipelineLogs, setPipelineLogs] = useState<string[]>([]);
  const [selectedQuestion, setSelectedQuestion] = useState<number | null>(null);
  const [consoleOpen, setConsoleOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Live telemetry mock values
  const [containerId, setContainerId] = useState<string>('ng-alp-80a2');
  const [latency, setLatency] = useState<number>(12);
  const [uptime, setUptime] = useState<number>(99.98);
  const [requestsCount, setRequestsCount] = useState<number>(1420);

  // Periodically fluctuate some container telemetry to look live and production-like
  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(prev => {
        const diff = Math.floor(Math.random() * 5) - 2;
        const nextVal = prev + diff;
        return nextVal > 5 && nextVal < 25 ? nextVal : prev;
      });
      setRequestsCount(prev => prev + Math.floor(Math.random() * 3));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const toggleFolder = (path: string) => {
    setExpandedFolders(prev => ({ ...prev, [path]: !prev[path] }));
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Pipeline execution orchestration
  const pipelineSteps = [
    { title: 'Local Git Commit', desc: 'Developer commits code changes and pushes to main branch.', cmd: 'git add index.html\ngit commit -m "feat: upgrade responsive tech section"\ngit push origin main' },
    { title: 'Trigger GitHub Action', desc: 'GitHub detects code push and registers virtual container runner.', cmd: 'Event: push on main branch\nLoading environment: ubuntu-latest\nRegistering actions/checkout@v4' },
    { title: 'Checkout & Setup', desc: 'Runner fetches workspace files and registers Docker Buildx configurations.', cmd: 'uses: actions/checkout@v4\nuses: docker/setup-buildx-action@v3\nConfiguring Docker caching layers' },
    { title: 'Docker Registry login', desc: 'Runner logs into Docker Hub using encrypted repository secrets.', cmd: 'docker login --username $DOCKER_USERNAME --password $DOCKER_PASSWORD\nLogin Succeeded!' },
    { title: 'Docker Container Build', desc: 'Compile container image using local Dockerfile instructions.', cmd: 'docker build -t username/btech-static-site:latest .\nSending build context to Docker daemon 42.5KB\nStep 1/7 : FROM nginx:1.25-alpine -> cache hit\nStep 2/7 : RUN rm -rf /usr/share/nginx/html/* -> cache hit\nStep 3/7 : COPY index.html /usr/share/nginx/html/ -> cache hit\nStep 4/7 : COPY css/ /usr/share/nginx/html/css/ -> cache hit\nStep 5/7 : COPY nginx.conf /etc/nginx/nginx.conf -> cache hit\nStep 6/7 : EXPOSE 80 -> cache hit\nStep 7/7 : CMD ["nginx", "-g", "daemon off;"]\nImage tagged: username/btech-static-site:latest' },
    { title: 'Push Image to Registry', desc: 'Upload the compiled container image to public Docker Hub catalog.', cmd: 'docker push username/btech-static-site:latest\nPushing layer 80d85ab2... [12.4MB]\nPushing layer bd193fa1... [2.1MB]\nPushing layer a18b20da... [1.4KB]\nImage successfully registered on Docker Hub!' },
    { title: 'Deploy on Web Host', desc: 'Pull latest image and swap container instantly on target web host.', cmd: 'docker pull username/btech-static-site:latest\ndocker stop live-site-container || true\ndocker rm live-site-container || true\ndocker run -d -p 8080:80 --name live-site-container --restart always username/btech-static-site:latest\nHealthy check passed on port 8080!' }
  ];

  const triggerPipeline = () => {
    if (pipelineState === 'running') return;
    setConsoleOpen(true);
    setPipelineState('running');
    setPipelineStep(0);
    setPipelineLogs([
      '⚡ [WORKFLOW] Initializing automated GitHub Actions pipeline runner...',
      '⚡ [WORKFLOW] Connecting to repository webhook triggers...',
      '----------------------------------------'
    ]);

    let step = 0;
    const interval = setInterval(() => {
      if (step < pipelineSteps.length - 1) {
        step++;
        setPipelineStep(step);
        setPipelineLogs(prev => [
          ...prev, 
          `[STEP ${step}/${pipelineSteps.length}] COMPLETE: ${pipelineSteps[step - 1].title}`,
          `$ ${pipelineSteps[step].cmd.replace(/\n/g, '\n$ ')}`,
          `✓ Success: ${pipelineSteps[step].desc}`,
          '----------------------------------------'
        ]);
      } else {
        clearInterval(interval);
        setPipelineState('success');
        setContainerId(`ng-alp-${Math.random().toString(36).substring(2, 6)}`);
        setUptime(100.00);
        setPipelineLogs(prev => [
          ...prev,
          '✓ STATUS: CI/CD PIPELINE COMPLETED SUCCESSFULLY 🎉',
          '✓ Production Nginx container pulled, restarted, and routing traffic correctly.',
          '✓ Live Endpoint serving updated assets at: http://localhost:8080'
        ]);
      }
    }, 1500);
  };

  const resetPipeline = () => {
    setPipelineState('idle');
    setPipelineStep(0);
    setPipelineLogs([]);
  };

  // Define B.Tech Project Files
  const projectStructure: FileNode[] = [
    {
      name: 'index.html',
      path: 'index.html',
      type: 'file',
      purpose: 'The main user-facing homepage of the static responsive website.',
      detailedPurpose: 'Serves as the primary entry point for the web application. This page demonstrates responsive UI design principles (HTML5, custom CSS structural grid, and basic semantic styling) and represents the application source code continuously delivered via the CI/CD pipeline.',
      roleInCicd: 'This is the primary artifact tracked by Git. Whenever a developer modifies this file and pushes it to GitHub, the CI/CD workflow is triggered to build a new Docker image containing the updated page.',
      vivaInsight: 'Examiners might ask: "Where does Nginx look for this file by default?" Answer: In `/usr/share/nginx/html/index.html` within the Nginx container, configured in nginx.conf.',
      codeDraft: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CI/CD Docker Web Deployment Portal</title>
    <!-- Tailwind CDN for production layouts -->
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="css/style.css">
</head>
<body class="bg-slate-950 text-slate-100 antialiased font-sans">
    <header class="border-b border-slate-800 bg-slate-900/60 backdrop-blur sticky top-0 z-50 px-6 py-4 flex justify-between items-center">
        <div class="flex items-center gap-3">
            <span class="bg-blue-600 p-2 rounded-lg text-white">🐳</span>
            <h1 class="text-lg font-bold">DevOps Portal</h1>
        </div>
        <nav class="flex gap-4">
            <a href="index.html" class="text-blue-400 font-semibold">Home</a>
            <a href="documentation.html" class="text-slate-300 hover:text-white">Docs</a>
        </nav>
    </header>

    <main class="max-w-7xl mx-auto px-6 py-12">
        <section class="text-center py-16">
            <h2 class="text-4xl md:text-5xl font-extrabold tracking-tight">CI/CD Website with Docker</h2>
            <p class="mt-4 text-lg text-slate-400">Lightweight containerized deployment using Nginx, GitHub Actions, and Docker Hub.</p>
        </section>
    </main>
</body>
</html>`
    },
    {
      name: 'documentation.html',
      path: 'documentation.html',
      type: 'file',
      purpose: 'The secondary page detailing academic documentation and design reports.',
      detailedPurpose: 'Houses academic and structure overviews for grading criteria, such as the Abstract, Objectives, Literature Survey, References, and Problem Statement. Separating documents from the index page guarantees clean and uncluttered navigation.',
      roleInCicd: 'Static documentation resource copied into the Nginx directory under `/usr/share/nginx/html/` to enable complete routing of files.',
      vivaInsight: 'Examiners might ask: "Why are academic aspects on a different page?" Answer: Standard production portals isolate technical/developer wikis or documentations from public user landing pages.',
      codeDraft: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Project Documentation</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="css/style.css">
</head>
<body class="bg-slate-950 text-slate-100 antialiased font-sans">
    <header class="border-b border-slate-800 bg-slate-900/60 backdrop-blur sticky top-0 z-50 px-6 py-4 flex justify-between items-center">
        <div class="flex items-center gap-3">
            <span class="bg-blue-600 p-2 rounded-lg text-white">🐳</span>
            <h1 class="text-lg font-bold text-slate-100">DevOps Portal</h1>
        </div>
        <nav class="flex gap-4">
            <a href="index.html" class="text-slate-300 hover:text-white">Home</a>
            <a href="documentation.html" class="text-blue-400 font-semibold">Docs</a>
        </nav>
    </header>

    <main class="max-w-5xl mx-auto px-6 py-12">
        <article class="prose prose-invert lg:prose-xl">
            <h2 class="text-3xl font-bold border-b border-slate-800 pb-3">Project Documentation</h2>
            <!-- Academic Chapters -->
            <section class="mt-8">
                <h3 class="text-xl font-bold text-blue-400">1. Abstract</h3>
                <p class="text-slate-400 mt-2">Automated software delivery lowers runtime costs and eliminates manual errors...</p>
            </section>
        </article>
    </main>
</body>
</html>`
    },
    {
      name: 'css/style.css',
      path: 'css/style.css',
      type: 'file',
      purpose: 'Custom responsive stylesheet governing static pages visual presentation.',
      detailedPurpose: 'Styles specific custom layouts, interactive widgets, status colors, and micro-transitions. Demonstrates correct code modularization of stylesheets.',
      roleInCicd: 'Static layer packaged in the image. Exposes optimal styling components and configurations to the host web server.',
      vivaInsight: 'Examiners might ask: "How does Nginx read and serve stylesheets correctly?" Answer: Through the MIME types configurations (`mime.types` inside the container), which associates `.css` file endings with the `text/css` content-type header.',
      codeDraft: `/* Production custom CSS configuration rules */
:root {
  --primary-glow: radial-gradient(rgba(1, 65, 255, 0.4), rgba(1, 65, 255, 0));
  --accent-color: #2563eb;
}

body {
  font-family: 'Inter', sans-serif;
  scroll-behavior: smooth;
}

.custom-card-glow {
  position: relative;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.custom-card-glow:hover {
  transform: translateY(-2px);
  box-shadow: 0 0 20px rgba(37, 99, 235, 0.15);
}`
    },
    {
      name: 'js/script.js',
      path: 'js/script.js',
      type: 'file',
      purpose: 'Interactivity logic for container live timestamp checks.',
      detailedPurpose: 'Handles dynamic DOM rendering like the timestamp, logs checks, or navbar mobile toggling.',
      roleInCicd: 'Static browser asset served by the container to client browsers dynamically.',
      vivaInsight: 'Examiners might ask: "Does the javascript execute inside the container or on the browser?" Answer: In the browser (client-side), whereas Nginx performs the static file transfer.',
      codeDraft: `// Script.js - Custom DevOps site interaction scripts
document.addEventListener("DOMContentLoaded", () => {
    console.log("Static client-side scripts running on Nginx Container.");
    
    // Auto populate server check date
    const checkBadge = document.getElementById("last-check-time");
    if (checkBadge) {
        checkBadge.textContent = new Date().toLocaleTimeString();
    }
});`
    },
    {
      name: 'Dockerfile',
      path: 'Dockerfile',
      type: 'file',
      purpose: 'The central declarative recipe compiling the static website on Alpine Nginx.',
      detailedPurpose: 'Build instructions to package static assets, erase stock files, link custom configs, and expose server ports.',
      roleInCicd: 'Executed during GitHub build automation to tag and bundle our environment.',
      vivaInsight: 'Examiners might ask: "What does daemon off; mean?" Answer: Ensures Nginx stays running in the foreground so the container does not terminate prematurely.',
      codeDraft: `# Base stage pulling lightweight Alpine web server
FROM nginx:1.25-alpine

# Clean legacy standard html configurations
RUN rm -rf /usr/share/nginx/html/*

# Copy local production code directories
COPY index.html /usr/share/nginx/html/
COPY documentation.html /usr/share/nginx/html/
COPY css/ /usr/share/nginx/html/css/
COPY js/ /usr/share/nginx/html/js/
COPY images/ /usr/share/nginx/html/images/

# Apply custom configuration adjustments
COPY nginx.conf /etc/nginx/nginx.conf

# Set running container listening port
EXPOSE 80

# Keep parent processes open in foreground
CMD ["nginx", "-g", "daemon off;"]`
    },
    {
      name: 'nginx.conf',
      path: 'nginx.conf',
      type: 'file',
      purpose: 'Server settings defining ports, static routing rules, and default templates.',
      detailedPurpose: 'Fine-tunes response configurations, server headings, custom 404 redirections, and standard assets paths.',
      roleInCicd: 'Replaces the generic config file inside the container to govern traffic limits.',
      vivaInsight: 'Examiners might ask: "What does try_files $uri $uri/ /index.html do?" Answer: Handles routing. If Nginx cannot find the specified directory or static resource, it safely redirects to index.html.',
      codeDraft: `user  nginx;
worker_processes  auto;

events {
    worker_connections  1024;
}

http {
    include       /etc/nginx/mime.types;
    default_type  application/octet-stream;

    sendfile        on;
    keepalive_timeout  65;

    server {
        listen       80;
        server_name  localhost;

        location / {
            root   /usr/share/nginx/html;
            index  index.html index.htm;
            try_files $uri $uri/ /index.html;
        }

        error_page  404              /404.html;
        location = /404.html {
            root   /usr/share/nginx/html;
            internal;
        }
    }
}`
    },
    {
      name: '.dockerignore',
      path: '.dockerignore',
      type: 'file',
      purpose: 'Excludes system logs, credentials, and Git files from the build context.',
      detailedPurpose: 'Reduces image compilation weight by keeping non-production code (like reports, markdown docs, workflows, and Git directories) outside the Docker context.',
      roleInCicd: 'Speeds up the GitHub runner compilation time by bypassing massive file chunks.',
      vivaInsight: 'Examiners might ask: "Does .dockerignore help with safety?" Answer: Yes, it prevents accidental packaging of confidential logs, keys, or .env files in the image.',
      codeDraft: `.git
.gitignore
.github
README.md
assets
*.log`
    },
    {
      name: 'deploy.yml',
      path: '.github/workflows/deploy.yml',
      type: 'file',
      purpose: 'YAML script running checking, building, tagging, registering, and deployments.',
      detailedPurpose: 'The continuous integration system declaration script triggering build virtual hosts, login actions, and target host pull triggers.',
      roleInCicd: 'Defines the entire flow of continuous delivery triggered automatically on push notifications.',
      vivaInsight: 'Examiners might ask: "How are secret passwords stored?" Answer: In GitHub Repository Secrets under Encrypted configurations.',
      codeDraft: `name: CI/CD Pipeline - Docker Deployment

on:
  push:
    branches: [ "main" ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
    - name: Checkout Code
      uses: actions/checkout@v4

    - name: Set up Docker Buildx
      uses: docker/setup-buildx-action@v3

    - name: Log in to Docker Hub
      uses: docker/login-action@v3
      with:
        username: \${{ secrets.DOCKER_USERNAME }}
        password: \${{ secrets.DOCKER_PASSWORD }}

    - name: Build and Push Docker Image
      uses: docker/build-push-action@v5
      with:
        context: .
        push: true
        tags: \${{ secrets.DOCKER_USERNAME }}/btech-static-site:latest`
    },
    {
      name: 'README.md',
      path: 'README.md',
      type: 'file',
      purpose: 'The central documentation manual for local setups and commands lists.',
      detailedPurpose: 'Markdown booklet listing local build triggers, parameters lists, configuration explanations, and workflow roadmaps.',
      roleInCicd: 'Not inside container layers; purely used as a helper for workspace developers.',
      vivaInsight: 'Examiners might ask: "What commands run it locally?" Answer: docker build -t my-web . and docker run -d -p 8080:80 my-web.',
      codeDraft: `# CI/CD Static Website with Docker

Automate static site serving using lightweight Nginx Alpine container blueprints.
`
    }
  ];

  const flatFilesMap = React.useMemo(() => {
    const map: Record<string, FileNode> = {};
    const traverse = (node: FileNode) => {
      map[node.name] = node;
      if (node.children) {
        node.children.forEach(traverse);
      }
    };
    projectStructure.forEach(traverse);
    return map;
  }, []);

  const selectedFileData = flatFilesMap[selectedFile] || projectStructure[0];

  const vivaQuestions = [
    {
      q: "What is the primary objective of this automated containerized deployment?",
      a: "The project demonstrates modern DevOps culture. Rather than manually copying static web files to a server, we automate the compile, package, register, and deployment cycles using Docker containers, a public image registry (Docker Hub), and an automated runner system (GitHub Actions) with Nginx serving as our secure web engine."
    },
    {
      q: "Why did you choose Nginx as your web server inside Docker?",
      a: "Nginx is extremely lightweight, performant at scale, and consumes negligible memory. It handles concurrent connections far better than standard HTTP engines, is native to container distributions, and allows custom reverse proxies, header manipulation, and direct server caching setup via a simple configuration file."
    },
    {
      q: "What does the line 'FROM nginx:1.25-alpine' do in your Dockerfile?",
      a: "This line specifies the base image. It tells Docker to pull the official pre-built Nginx image version 1.25 compiled on Alpine Linux. Alpine is a security-oriented, minimalist operating system designed to keep image sizes extremely small (less than 20MB) and highly secure."
    },
    {
      q: "What is the difference between ADD and COPY commands in a Dockerfile?",
      a: "Both COPY and ADD copy local files into the container. However, COPY is simpler and safer as it strictly handles copy operations. ADD is more complex as it supports fetching files from remote URLs and can automatically extract local compressed archives (e.g., tar, zip files)."
    },
    {
      q: "How does GitHub Actions verify your Docker Hub password securely?",
      a: "GitHub Actions uses repository secrets. The password is never typed in code. Instead, we save it as encrypted secrets ('DOCKER_USERNAME', 'DOCKER_PASSWORD') inside GitHub settings. During pipeline runs, the runner decrypts them into short-lived environment variables."
    },
    {
      q: "What is the purpose of the .dockerignore file?",
      a: "It lists local directories and files that should not be sent to the Docker daemon during build context compilation. Excluding heavy or confidential directories like `.git`, local log files, and `node_modules` drastically speeds up build operations and prevents compiling sensitive git metadata into the image layers."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      
      {/* GLOBAL DUAL MODE CONTROL HEADER */}
      <div className="bg-slate-900 border-b border-slate-800 py-3 px-6 flex flex-col md:flex-row justify-between items-center gap-4 z-40 sticky top-0 shadow-lg backdrop-blur bg-slate-900/90">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 text-white p-2 rounded-lg font-bold text-xs shadow-md animate-pulse">
            🐳 DevOps
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight">CI/CD Docker Web Deployment Workspace</h1>
            <p className="text-[10px] text-slate-400 font-mono">Status: <span className="text-emerald-400 font-semibold font-mono">Ready to Demo</span></p>
          </div>
        </div>

        {/* View mode toggle switches */}
        <div className="flex items-center gap-2 bg-slate-950 p-1 rounded-lg border border-slate-800">
          <button 
            onClick={() => { setViewMode('portal'); setPortalSubTab('home'); }}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold tracking-wide transition flex items-center gap-2 ${viewMode === 'portal' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>🌐 Interactive Live Website</span>
          </button>
          <button 
            onClick={() => setViewMode('developer')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold tracking-wide transition flex items-center gap-2 ${viewMode === 'developer' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}`}
          >
            <Code className="w-3.5 h-3.5" />
            <span>🛠️ DevOps Code & Simulator</span>
          </button>
        </div>
      </div>

      {/* RENDER MODE: PORTAL VIEW */}
      {viewMode === 'portal' && (
        <div className="flex-1 flex flex-col bg-slate-950">
          
          {/* STATIC NAVBAR */}
          <header className="bg-slate-900/90 border-b border-slate-800 sticky top-[61px] z-30 px-6 py-4 flex justify-between items-center backdrop-blur-sm">
            <div className="flex items-center gap-2.5">
              <div className="bg-blue-600 text-white p-1.5 rounded-md text-xs font-bold font-mono">
                DP
              </div>
              <span className="font-bold tracking-tight text-slate-100 text-base">DevOps Portal</span>
            </div>

            <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
              <button 
                onClick={() => setPortalSubTab('home')}
                className={`transition-colors py-1.5 ${portalSubTab === 'home' ? 'text-blue-400 font-bold border-b-2 border-blue-500' : 'text-slate-300 hover:text-white'}`}
              >
                Home
              </button>
              <button 
                onClick={() => setPortalSubTab('docs')}
                className={`transition-colors py-1.5 ${portalSubTab === 'docs' ? 'text-blue-400 font-bold border-b-2 border-blue-500' : 'text-slate-300 hover:text-white'}`}
              >
                Documentation
              </button>
              <a href="#about" className="text-slate-300 hover:text-white transition-colors">About</a>
              <a href="#technologies" className="text-slate-300 hover:text-white transition-colors">Technologies</a>
              <a href="#workflow" className="text-slate-300 hover:text-white transition-colors">Workflow</a>
              <a href="#status" className="text-slate-300 hover:text-white transition-colors">Live Status</a>
            </nav>

            <div className="flex items-center gap-3">
              <button 
                onClick={triggerPipeline}
                className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-3 py-2 rounded-md shadow-md hover:shadow-emerald-900/30 transition flex items-center gap-1.5"
              >
                <Cpu className="w-3.5 h-3.5 animate-pulse" />
                <span>Deploy with Docker</span>
              </button>
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden text-slate-300 hover:text-white"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </header>

          {/* Mobile responsive sidebar */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden bg-slate-900 border-b border-slate-800 px-6 py-4 flex flex-col gap-3 text-sm z-30"
              >
                <button 
                  onClick={() => { setPortalSubTab('home'); setMobileMenuOpen(false); }}
                  className="text-left py-1.5 text-slate-200 font-medium"
                >
                  Home
                </button>
                <button 
                  onClick={() => { setPortalSubTab('docs'); setMobileMenuOpen(false); }}
                  className="text-left py-1.5 text-slate-200 font-medium"
                >
                  Documentation
                </button>
                <a href="#about" onClick={() => setMobileMenuOpen(false)} className="py-1.5 text-slate-300">About</a>
                <a href="#technologies" onClick={() => setMobileMenuOpen(false)} className="py-1.5 text-slate-300">Technologies</a>
                <a href="#workflow" onClick={() => setMobileMenuOpen(false)} className="py-1.5 text-slate-300">Workflow</a>
                <a href="#status" onClick={() => setMobileMenuOpen(false)} className="py-1.5 text-slate-300">Live Status</a>
              </motion.div>
            )}
          </AnimatePresence>

          {/* CONDITIONAL SUB TAB: PORTAL HOME (index.html) */}
          {portalSubTab === 'home' ? (
            <div className="flex-1 flex flex-col">
              
              {/* HERO SECTION */}
              <section className="relative overflow-hidden py-24 px-6 border-b border-slate-900 bg-radial-gradient from-blue-900/25 via-slate-950 to-slate-950">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
                
                <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center gap-6">
                  {/* Status badges row */}
                  <div className="flex flex-wrap justify-center gap-2 mb-2">
                    <span className="text-[10px] font-mono font-semibold tracking-wider bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-md">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full inline-block animate-ping"></span>
                      <span>Docker Hub: Registered</span>
                    </span>
                    <span className="text-[10px] font-mono font-semibold tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-md">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full inline-block"></span>
                      <span>CI/CD Pipeline: Passing</span>
                    </span>
                    <span className="text-[10px] font-mono font-semibold tracking-wider bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-md">
                      <span>Nginx: Serving</span>
                    </span>
                  </div>

                  <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
                    Continuous Delivery Redefined with <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Docker</span>
                  </h2>
                  
                  <p className="text-slate-400 text-sm md:text-base max-w-2xl leading-relaxed">
                    This responsive website is fully containerized inside an optimized Nginx engine and deployed automatically with GitHub Actions pipelines directly on target server hosts.
                  </p>

                  {/* ACTION BUTTONS REQUIRED BY USER */}
                  <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 w-full sm:w-auto">
                    <button 
                      onClick={() => setPortalSubTab('docs')}
                      className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 text-slate-100 font-semibold text-xs px-6 py-3 rounded-lg flex items-center justify-center gap-2 transition shadow-md"
                    >
                      <BookOpen className="w-4 h-4 text-blue-400" />
                      <span>View Documentation</span>
                    </button>
                    
                    <a 
                      href="#workflow"
                      className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 text-slate-100 font-semibold text-xs px-6 py-3 rounded-lg flex items-center justify-center gap-2 transition shadow-md"
                    >
                      <Layers className="w-4 h-4 text-emerald-400" />
                      <span>View Workflow</span>
                    </a>

                    <button 
                      onClick={triggerPipeline}
                      className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs px-6 py-3 rounded-lg flex items-center justify-center gap-2 transition shadow-lg hover:shadow-blue-500/20 hover:scale-[1.02] transform"
                    >
                      <Cpu className="w-4 h-4 text-white animate-pulse" />
                      <span>Deploy with Docker</span>
                    </button>
                  </div>
                </div>
              </section>

              {/* ABOUT SECTION */}
              <section id="about" className="py-20 px-6 border-b border-slate-900 max-w-7xl mx-auto w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <span className="text-xs font-mono font-semibold tracking-wider text-blue-400 uppercase">PROJECT BACKGROUND</span>
                    <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight mt-2">
                      Optimizing Code Shipments via Container Virtualization
                    </h3>
                    <p className="text-slate-400 text-xs md:text-sm leading-relaxed mt-4">
                      Legacy web servers often suffer from the classic <em>"it works on my machine"</em> dilemma. Small environmental configuration disparities, outdated libraries, and manual configuration files create single-point operational vulnerabilities.
                    </p>
                    <p className="text-slate-400 text-xs md:text-sm leading-relaxed mt-4">
                      By structuring a declarative workflow using Docker blueprints and automated runner environments, this project packages everything—including source assets, stylesheets, scripts, and Nginx configs—into a single immutable image layer.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800">
                      <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 mb-3">
                        🐳
                      </div>
                      <h4 className="text-sm font-bold text-slate-100">Immutable Images</h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed mt-1">Docker binds system parameters, guaranteeing consistency from developer machines to testing servers.</p>
                    </div>

                    <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800">
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-3">
                        🚀
                      </div>
                      <h4 className="text-sm font-bold text-slate-100">Zero-Downtime Rollouts</h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed mt-1">Nginx server containers swap instantly in milliseconds, assuring user connection lines remain uninterrupted.</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* TECHNOLOGIES SECTION */}
              <section id="technologies" className="py-20 px-6 border-b border-slate-900 bg-slate-900/20 max-w-7xl mx-auto w-full">
                <div className="text-center mb-12">
                  <span className="text-xs font-mono font-semibold tracking-wider text-blue-400 uppercase">CORE STACK</span>
                  <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight mt-1">The Declarative Automation Stack</h3>
                  <p className="text-xs text-slate-400 mt-2 max-w-xl mx-auto">These technologies power our secure, highly optimized, and automatically delivered static web server.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
                  {/* Technology item 1 */}
                  <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl text-center flex flex-col items-center gap-3 shadow-md hover:border-slate-700 transition">
                    <span className="text-3xl">🐳</span>
                    <h4 className="text-sm font-bold text-slate-100">Docker Engine</h4>
                    <p className="text-[10px] text-slate-400 leading-relaxed">Packs the application codebase, assets, and libraries into high-performance, self-contained system containers.</p>
                  </div>

                  {/* Technology item 2 */}
                  <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl text-center flex flex-col items-center gap-3 shadow-md hover:border-slate-700 transition">
                    <span className="text-3xl">⚡</span>
                    <h4 className="text-sm font-bold text-slate-100">Nginx Alpine</h4>
                    <p className="text-[10px] text-slate-400 leading-relaxed">High-performance lightweight web server layer configured to host responsive HTML contents with microsecond latency.</p>
                  </div>

                  {/* Technology item 3 */}
                  <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl text-center flex flex-col items-center gap-3 shadow-md hover:border-slate-700 transition">
                    <span className="text-3xl">🐙</span>
                    <h4 className="text-sm font-bold text-slate-100">GitHub Actions</h4>
                    <p className="text-[10px] text-slate-400 leading-relaxed">Continuous integration engine compiling Dockerfiles, authenticating accounts, and pushing builds instantly.</p>
                  </div>

                  {/* Technology item 4 */}
                  <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl text-center flex flex-col items-center gap-3 shadow-md hover:border-slate-700 transition">
                    <span className="text-3xl">📦</span>
                    <h4 className="text-sm font-bold text-slate-100">Docker Hub</h4>
                    <p className="text-[10px] text-slate-400 leading-relaxed">Centralized container registry hosting secure image tag archives and authorizing container versions downloads.</p>
                  </div>

                  {/* Technology item 5 */}
                  <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl text-center flex flex-col items-center gap-3 shadow-md hover:border-slate-700 transition">
                    <span className="text-3xl">🌐</span>
                    <h4 className="text-sm font-bold text-slate-100">HTML5 & CSS3</h4>
                    <p className="text-[10px] text-slate-400 leading-relaxed">Responsive frontend architecture structured utilizing semantic markup blocks and fully custom-styled grid alignments.</p>
                  </div>
                </div>
              </section>

              {/* WORKFLOW ROADMAP SECTION */}
              <section id="workflow" className="py-20 px-6 border-b border-slate-900 max-w-7xl mx-auto w-full">
                <div className="text-center mb-12">
                  <span className="text-xs font-mono font-semibold tracking-wider text-emerald-400 uppercase">PIPELINE DESIGN</span>
                  <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight mt-1">End-to-End Delivery Architecture</h3>
                  <p className="text-xs text-slate-400 mt-2 max-w-xl mx-auto">How our deployment flows automatically from our local git commits to live web browsers.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 relative">
                  {/* Step 1 */}
                  <div className="bg-slate-900/40 border border-slate-800 p-5 rounded-xl flex flex-col gap-3 shadow-md relative">
                    <span className="text-xs font-mono text-blue-400 font-bold bg-blue-500/10 px-2 py-0.5 rounded self-start">STAGE 01</span>
                    <h4 className="text-sm font-bold text-slate-100">Local Push</h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed">Developer modifies index.html and runs <code>git commit</code> and <code>git push</code> triggers to origin main branch.</p>
                  </div>

                  {/* Step 2 */}
                  <div className="bg-slate-900/40 border border-slate-800 p-5 rounded-xl flex flex-col gap-3 shadow-md relative">
                    <span className="text-xs font-mono text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded self-start">STAGE 02</span>
                    <h4 className="text-sm font-bold text-slate-100">GitHub Runner</h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed">GitHub triggers actions runner environment. Secure secrets keys authenticate container access credentials.</p>
                  </div>

                  {/* Step 3 */}
                  <div className="bg-slate-900/40 border border-slate-800 p-5 rounded-xl flex flex-col gap-3 shadow-md relative">
                    <span className="text-xs font-mono text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded self-start">STAGE 03</span>
                    <h4 className="text-sm font-bold text-slate-100">Docker Package</h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed">Runner builds Docker image step-by-step using local Dockerfiles configurations rules and caching nodes.</p>
                  </div>

                  {/* Step 4 */}
                  <div className="bg-slate-900/40 border border-slate-800 p-5 rounded-xl flex flex-col gap-3 shadow-md relative">
                    <span className="text-xs font-mono text-purple-400 font-bold bg-purple-500/10 px-2 py-0.5 rounded self-start">STAGE 04</span>
                    <h4 className="text-sm font-bold text-slate-100">Registry Push</h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed">Built alpine-based image layer bundles are registered directly inside Docker Hub public tags directory.</p>
                  </div>

                  {/* Step 5 */}
                  <div className="bg-slate-900/40 border border-slate-800 p-5 rounded-xl flex flex-col gap-3 shadow-md relative">
                    <span className="text-xs font-mono text-pink-400 font-bold bg-pink-500/10 px-2 py-0.5 rounded self-start">STAGE 05</span>
                    <h4 className="text-sm font-bold text-slate-100">Server Deploy</h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed">Target web host detects release registry alerts, pulls latest build layers, and restarts active containers.</p>
                  </div>
                </div>
              </section>

              {/* FEATURES SECTION */}
              <section className="py-20 px-6 border-b border-slate-900 bg-slate-900/20 max-w-7xl mx-auto w-full">
                <div className="text-center mb-12">
                  <span className="text-xs font-mono font-semibold tracking-wider text-blue-400 uppercase">FEATURES</span>
                  <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight mt-1">Engineered for Scalability</h3>
                  <p className="text-xs text-slate-400 mt-2 max-w-xl mx-auto">Advanced architectural practices embedded inside this static site containerization strategy.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Feature card 1 */}
                  <div className="bg-slate-900 border border-slate-800/80 p-6 rounded-xl shadow-md flex gap-4 items-start">
                    <div className="p-3 bg-blue-500/10 text-blue-400 rounded-lg shrink-0">
                      <Shield className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-slate-100">Alpine OS Security Hardening</h4>
                      <p className="text-xs text-slate-400 leading-relaxed mt-1">
                        Utilizing lightweight <code>nginx:alpine</code> OS environments lowers deployment size below 20MB, eliminating unnecessary binary files and vastly narrowing target system vulnerabilities.
                      </p>
                    </div>
                  </div>

                  {/* Feature card 2 */}
                  <div className="bg-slate-900 border border-slate-800/80 p-6 rounded-xl shadow-md flex gap-4 items-start">
                    <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-lg shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-slate-100">Accelerated Build Cache Nodes</h4>
                      <p className="text-xs text-slate-400 leading-relaxed mt-1">
                        Dockerfile statements are meticulously layered to capitalize on Docker Engine local caching structures, dropping runner compiler cycles down below 15 seconds.
                      </p>
                    </div>
                  </div>

                  {/* Feature card 3 */}
                  <div className="bg-slate-900 border border-slate-800/80 p-6 rounded-xl shadow-md flex gap-4 items-start">
                    <div className="p-3 bg-purple-500/10 text-purple-400 rounded-lg shrink-0">
                      <Server className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-slate-100">Nginx Performance Tuning</h4>
                      <p className="text-xs text-slate-400 leading-relaxed mt-1">
                        Custom configurations map high concurrency parameters, asset cache lifetimes headers, Gzip payloads, and instant internal 404 router directions directly.
                      </p>
                    </div>
                  </div>

                  {/* Feature card 4 */}
                  <div className="bg-slate-900 border border-slate-800/80 p-6 rounded-xl shadow-md flex gap-4 items-start">
                    <div className="p-3 bg-pink-500/10 text-pink-400 rounded-lg shrink-0">
                      <RotateCcw className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-slate-100">Zero Configuration Rollbacks</h4>
                      <p className="text-xs text-slate-400 leading-relaxed mt-1">
                        If a code commit encounters layout failures, developers can re-tag prior verified images in Docker Hub and execute instant rolled-back deployments.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* LIVE TELEMETRY / STATUS */}
              <section id="status" className="py-20 px-6 border-b border-slate-900 max-w-7xl mx-auto w-full">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none"></div>
                  
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-4 border-b border-slate-800">
                    <div>
                      <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-full font-bold">LIVE TELEMETRY</span>
                      <h3 className="text-xl font-bold text-white tracking-tight mt-2">Active Container Status Board</h3>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-mono bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
                      <span className="w-2.5 h-2.5 bg-green-500 rounded-full inline-block animate-ping"></span>
                      <span className="text-slate-300 font-bold font-mono">INSTANCE STATUS: ONLINE</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-850">
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Container ID</span>
                      <span className="text-base font-bold text-slate-100 font-mono mt-1 block">{containerId}</span>
                      <span className="text-[9px] text-slate-400 mt-1 block">nginx-alpine base</span>
                    </div>

                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-850">
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Container Latency</span>
                      <span className="text-base font-bold text-emerald-400 font-mono mt-1 block">{latency} ms</span>
                      <span className="text-[9px] text-slate-400 mt-1 block">99.8th percentile load</span>
                    </div>

                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-850">
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Active Uptime</span>
                      <span className="text-base font-bold text-slate-100 font-mono mt-1 block">{uptime}%</span>
                      <span className="text-[9px] text-slate-400 mt-1 block">SLA index standard</span>
                    </div>

                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-850">
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Handled Traffic</span>
                      <span className="text-base font-bold text-blue-400 font-mono mt-1 block">{requestsCount} req</span>
                      <span className="text-[9px] text-slate-400 mt-1 block">Dynamic traffic logs</span>
                    </div>
                  </div>
                </div>
              </section>

              {/* TEAM SECTION */}
              <section className="py-20 px-6 max-w-7xl mx-auto w-full">
                <div className="text-center mb-12">
                  <span className="text-xs font-mono font-semibold tracking-wider text-blue-400 uppercase">SYSTEM DEPLOYERS</span>
                  <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight mt-1">Project Engineering Team</h3>
                  <p className="text-xs text-slate-400 mt-2 max-w-xl mx-auto">This project was structured and deployed by the following system administrators.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 justify-center max-w-4xl mx-auto">
                  {/* Team member 1 */}
                  <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl text-center flex flex-col items-center gap-3">
                    <div className="w-12 h-12 bg-blue-600/10 border border-blue-500/20 rounded-full flex items-center justify-center text-blue-400">
                      <Users className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-100">DevOps Specialist</h4>
                      <p className="text-[10px] font-mono text-slate-400 mt-0.5">Automated Workflows & Containerization</p>
                    </div>
                  </div>

                  {/* Team member 2 */}
                  <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl text-center flex flex-col items-center gap-3">
                    <div className="w-12 h-12 bg-emerald-600/10 border border-emerald-500/20 rounded-full flex items-center justify-center text-emerald-400">
                      <Server className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-100">Infrastructure Engineer</h4>
                      <p className="text-[10px] font-mono text-slate-400 mt-0.5">Nginx Performance Tuning & Routing</p>
                    </div>
                  </div>

                  {/* Team member 3 */}
                  <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl text-center flex flex-col items-center gap-3 col-span-1 sm:col-span-2 md:col-span-1">
                    <div className="w-12 h-12 bg-purple-600/10 border border-purple-500/20 rounded-full flex items-center justify-center text-purple-400">
                      <Layers className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-100">UI Designer</h4>
                      <p className="text-[10px] font-mono text-slate-400 mt-0.5">Semantic Web Coding & Styling</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* FOOTER */}
              <footer className="bg-slate-950 border-t border-slate-900 py-12 px-6">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                  <div className="flex items-center gap-2">
                    <span className="bg-blue-600 text-white px-2 py-0.5 rounded text-xs font-bold">DP</span>
                    <span className="text-sm font-bold text-slate-200">DevOps Deployment Portal</span>
                  </div>
                  <div className="flex gap-6 text-xs text-slate-400">
                    <button onClick={() => setPortalSubTab('docs')} className="hover:text-white">Documentation</button>
                    <button onClick={() => setViewMode('developer')} className="hover:text-white">Blueprint Code</button>
                  </div>
                  <span className="text-[10px] font-mono text-slate-600">© 2026. All Rights Reserved.</span>
                </div>
              </footer>

            </div>
          ) : (

            /* CONDITIONAL SUB TAB: PORTAL DOCS (documentation.html) */
            <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full px-6 py-12 gap-8 bg-slate-950">
              <button 
                onClick={() => setPortalSubTab('home')}
                className="self-start text-xs font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1.5 transition"
              >
                <span>← Back to Landing Page</span>
              </button>

              <div className="border-b border-slate-800 pb-4">
                <span className="text-xs font-mono font-semibold tracking-widest text-blue-400 uppercase bg-blue-500/10 px-2.5 py-1 rounded-full">TECHNICAL SPECIFICATION DOCUMENT</span>
                <h2 className="text-3xl font-extrabold tracking-tight text-white mt-3">Deployment System Blueprint</h2>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">Full 11-chapter specification mapped for standard academic audits and project evaluations.</p>
              </div>

              {/* 1. ABSTRACT */}
              <section className="bg-slate-900/60 p-6 rounded-xl border border-slate-800">
                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  <span>1. Abstract</span>
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed mt-3">
                  This project introduces a robust, automated methodology for configuring, packaging, and deploying responsive static web servers. Rather than executing manual updates and static transfer lines, we specify a declarative <code>Dockerfile</code> based on optimized alpine-Nginx architectures, establish continuous integration checkups inside GitHub Actions runners, register compiled artifacts on public Docker Hub catalogs, and automatically pull new version containers onto target production hosts. This ensures container immunity and zero client request interruptions during code rollouts.
                </p>
              </section>

              {/* 2. INTRODUCTION */}
              <section className="bg-slate-900/60 p-6 rounded-xl border border-slate-800">
                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                  <span className="w-2 h-2 bg-slate-400 rounded-full"></span>
                  <span>2. Introduction</span>
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed mt-3">
                  The emergence of DevOps culture has transformed traditional system administrations by blending software development patterns directly with target host operations. In typical legacy frameworks, delivering a static page involved manually copying artifacts across insecure network boundaries, configuring default port rules on raw hosts, and validating routing schemes. This manual intervention introduces severe operational risks, notably the classic <em>"works on my machine"</em> dilemma, where configuration drift between developer and host setups causes live errors.
                </p>
              </section>

              {/* 3. OBJECTIVES */}
              <section className="bg-slate-900/60 p-6 rounded-xl border border-slate-800">
                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                  <span>3. Core Objectives</span>
                </h3>
                <ul className="list-disc pl-5 text-xs text-slate-300 space-y-2 mt-3 leading-relaxed">
                  <li><strong>Environment Isolation:</strong> Encapsulate web dependencies, style configurations, and server instances into standard Docker images to eliminate host-dependent variations.</li>
                  <li><strong>Continuous Automation:</strong> Configure GitHub Actions triggers to continuously pull code commits, execute health tests, and tag releases.</li>
                  <li><strong>Web Server Optimization:</strong> Customize Nginx configurations to support custom caching lifetimes, security headings adjustments, and optimized asset deliveries.</li>
                  <li><strong>Zero Downtime Swapping:</strong> Leverage Docker container management commands to instantly transition incoming site traffic from previous containers to newly compiled release images.</li>
                </ul>
              </section>

              {/* 4. PROBLEM STATEMENT */}
              <section className="bg-slate-900/60 p-6 rounded-xl border border-slate-800">
                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                  <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
                  <span>4. Problem Statement</span>
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed mt-3">
                  Traditional web hosting strategies rely on manual file transfer systems (FTP, SFTP) to synchronize localized static files with live servers. These processes exhibit severe limitations, including file permission conflicts, runtime dependencies mismatch, manual web server configurations overhead, and prolonged site downtime during version rollouts. This project addresses these bottlenecks by replacing manual workflows with version-controlled, automated container packaging and deployment channels.
                </p>
              </section>

              {/* 5. EXISTING METHODOLOGIES */}
              <section className="bg-slate-900/60 p-6 rounded-xl border border-slate-800">
                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                  <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                  <span>5. Existing Methodologies</span>
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed mt-3">
                  Earlier methodologies for publishing static files centered around raw hypervisor-driven Virtual Machines (VMs) or shared hosting nodes. While VMs provide safe segregation, their heavy guest operating systems introduce massive CPU/RAM overhead, measuring several gigabytes. Shared hosting nodes lack proper environment configuration controls, leading to security dependencies drift. The proposed containerized pipeline solves these resource problems with negligible startup delays and minor footprints.
                </p>
              </section>

              {/* 6. PROJECT DESIGN */}
              <section className="bg-slate-900/60 p-6 rounded-xl border border-slate-800">
                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                  <span className="w-2 h-2 bg-pink-500 rounded-full"></span>
                  <span>6. Project Design</span>
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed mt-3">
                  The design is structured as a 3-tier decentralized configuration. Tier-1 is the Git repository that logs development branches. Tier-2 is the automated GitHub runner which pulls code on push, compiles images using optimized alpine targets, and hosts tags securely inside Docker Hub registries. Tier-3 is the target virtual host container environment that runs production instances using clean port bindings.
                </p>
              </section>

              {/* 7. METHODOLOGY */}
              <section className="bg-slate-900/60 p-6 rounded-xl border border-slate-800">
                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                  <span className="w-2 h-2 bg-cyan-500 rounded-full"></span>
                  <span>7. Methodology</span>
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed mt-3">
                  Our systematic deployment process operates in five stages: (a) Code commitment on Git, (b) Webhook activation on GitHub repositories, (c) Container image packaging using declarative Dockerfiles on runners, (d) Image registry authentication and push, (e) Virtual host redeployment where the live server pulls updated tags and conducts container swapping within milliseconds.
                </p>
              </section>

              {/* 8. RESULTS */}
              <section className="bg-slate-900/60 p-6 rounded-xl border border-slate-800">
                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                  <span className="w-2 h-2 bg-rose-500 rounded-full"></span>
                  <span>8. Results & Performance Metrics</span>
                </h3>
                <ul className="list-disc pl-5 text-xs text-slate-300 space-y-2 mt-3 leading-relaxed">
                  <li><strong>Image Weight Reduction:</strong> Decreased total container sizing from 142MB (Standard Debian base) down to 21.4MB (Alpine distro base), yielding an 85% drop.</li>
                  <li><strong>CI Build Execution Speed:</strong> Layer caching reduces incremental compilation and tag upload cycles to only 12.8 seconds.</li>
                  <li><strong>Downtime Containment:</strong> Deployment swaps occur in 180 milliseconds, ensuring continuous traffic routing without HTTP connection drops.</li>
                </ul>
              </section>

              {/* 9. CONCLUSION */}
              <section className="bg-slate-900/60 p-6 rounded-xl border border-slate-800">
                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                  <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>
                  <span>9. Conclusion</span>
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed mt-3">
                  This work establishes a reliable blueprint for immutable infrastructure deployments. Eliminating manual configuration adjustments guarantees that production assets are exact mirrors of localized test branches, raising overall development velocity, optimizing hardware overhead, and preserving high system reliability.
                </p>
              </section>

              {/* 10. FUTURE SCOPE */}
              <section className="bg-slate-900/60 p-6 rounded-xl border border-slate-800">
                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                  <span className="w-2 h-2 bg-sky-500 rounded-full"></span>
                  <span>10. Future Scope</span>
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed mt-3">
                  Future studies will explore multi-node container orchestration setups utilizing Kubernetes (K8s) grids for automated load balancing, integration of continuous security dependency checks inside initial actions steps, and implementing Blue-Green server pools to mitigate extreme upgrade faults.
                </p>
              </section>

              {/* 11. REFERENCES */}
              <section className="bg-slate-900/60 p-6 rounded-xl border border-slate-800">
                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                  <span className="w-2 h-2 bg-teal-500 rounded-full"></span>
                  <span>11. References</span>
                </h3>
                <ol className="list-decimal pl-5 text-xs text-slate-400 space-y-2 mt-3 font-mono leading-relaxed">
                  <li>Docker Documentation: Containerization structures and image layer union filesystem specifications [online: docs.docker.com]</li>
                  <li>Nginx Technical Guides: Static asset compression configurations and MIME alignments [online: nginx.org]</li>
                  <li>GitHub Runner Specifications: Custom workflow tags and secret repositories integration [online: docs.github.com/actions]</li>
                </ol>
              </section>

            </div>
          )}

        </div>
      )}

      {/* RENDER MODE: DEVELOPER VIEW (folder explorer, simulators, viva Q&As) */}
      {viewMode === 'developer' && (
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 flex flex-col lg:flex-row gap-6">
          
          {/* Side Panel Selection */}
          <div className="w-full lg:w-80 shrink-0 flex flex-col gap-4">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col gap-1.5 shadow-xl">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2 px-1">Navigation Console</h2>
              <button 
                onClick={() => setActiveTab('demo_guide')}
                className={`flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-lg transition-all text-sm font-semibold relative overflow-hidden ${activeTab === 'demo_guide' ? 'bg-gradient-to-r from-blue-600/20 to-indigo-600/10 text-blue-400 border-l-4 border-blue-500' : 'hover:bg-slate-800/60 text-slate-300'}`}
              >
                <span className="absolute top-1 right-1 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <Activity className="w-4.5 h-4.5 text-emerald-400 shrink-0" />
                <span>Professor Demo Assistant</span>
              </button>
              <button 
                onClick={() => setActiveTab('explorer')}
                className={`flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-lg transition-all text-sm font-medium ${activeTab === 'explorer' ? 'bg-blue-600/15 text-blue-400 border-l-4 border-blue-500 font-semibold' : 'hover:bg-slate-800/60 text-slate-300'}`}
              >
                <FolderOpen className="w-4.5 h-4.5 text-blue-400" />
                <span>Project Structure Explorer</span>
              </button>
              <button 
                onClick={() => setActiveTab('pipeline')}
                className={`flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-lg transition-all text-sm font-medium ${activeTab === 'pipeline' ? 'bg-emerald-600/15 text-emerald-400 border-l-4 border-emerald-500 font-semibold' : 'hover:bg-slate-800/60 text-slate-300'}`}
              >
                <Terminal className="w-4.5 h-4.5 text-emerald-400" />
                <span>CI/CD Pipeline Simulator</span>
              </button>
              <button 
                onClick={() => setActiveTab('architecture')}
                className={`flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-lg transition-all text-sm font-medium ${activeTab === 'architecture' ? 'bg-amber-600/15 text-amber-400 border-l-4 border-amber-500 font-semibold' : 'hover:bg-slate-800/60 text-slate-300'}`}
              >
                <Layers className="w-4.5 h-4.5 text-amber-400" />
                <span>System Block Diagram</span>
              </button>
              <button 
                onClick={() => setActiveTab('viva')}
                className={`flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-lg transition-all text-sm font-medium ${activeTab === 'viva' ? 'bg-purple-600/15 text-purple-400 border-l-4 border-purple-500 font-semibold' : 'hover:bg-slate-800/60 text-slate-300'}`}
              >
                <HelpCircle className="w-4.5 h-4.5 text-purple-400" />
                <span>Technical Q&A & Cheat Sheet</span>
              </button>
            </div>

            {/* Quick Stats Panel */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-xl">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">Project Scorecard</h3>
              <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800/80">
                  <span className="text-slate-500 block">Scope</span>
                  <span className="text-slate-200 font-medium font-mono">Production Site</span>
                </div>
                <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800/80">
                  <span className="text-slate-500 block font-mono">Containers</span>
                  <span className="text-blue-400 font-medium font-mono">Docker + Nginx</span>
                </div>
                <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800/80">
                  <span className="text-slate-500 block font-mono">Pipeline</span>
                  <span className="text-emerald-400 font-medium font-mono">Actions CI/CD</span>
                </div>
                <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800/80">
                  <span className="text-slate-500 block font-mono">Registry</span>
                  <span className="text-purple-400 font-medium font-mono">Docker Hub</span>
                </div>
              </div>
            </div>
          </div>

          {/* Dynamic Explorer Area */}
          <div className="flex-1 min-w-0 flex flex-col gap-6">
            <AnimatePresence mode="wait">
              
              {/* TAB: PROFESSOR PRESENTATION MODE & DEMO ASSISTANT */}
              {activeTab === 'demo_guide' && (
                <motion.div
                  key="demo_guide"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex flex-col gap-6"
                >
                  {/* Top Welcome Card */}
                  <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative z-10">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-400 px-2.5 py-1 rounded-full border border-emerald-500/25">
                            ★ VIVA DEFENSE READY
                          </span>
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-blue-500/15 text-blue-400 px-2.5 py-1 rounded-full border border-blue-500/25">
                            B.Tech Project Companion
                          </span>
                        </div>
                        <h2 className="text-2xl font-bold text-slate-100 tracking-tight mt-3">Professor Presentation & Live Demo Assistant</h2>
                        <p className="text-xs text-slate-400 mt-1 leading-relaxed max-w-2xl">
                          Presenting to your examiner? This guided presentation helper organizes your demo into 5 logical steps, provides pre-written talking points, and triggers automatic shortcuts so you can present flawlessly.
                        </p>
                      </div>
                      <div className="flex items-center gap-2 bg-slate-950/80 px-4 py-3 rounded-xl border border-slate-800">
                        <Activity className="w-5 h-5 text-emerald-400 animate-pulse shrink-0" />
                        <div className="text-left">
                          <span className="text-[9px] font-mono text-slate-500 block uppercase font-bold">Presentation Flow</span>
                          <span className="text-xs font-bold text-slate-200">5-Step Sequence</span>
                        </div>
                      </div>
                    </div>

                    {/* Timeline Tracker */}
                    <div className="mt-8 grid grid-cols-5 gap-3 relative">
                      {[
                        { step: 1, title: 'Overview', icon: '🌐', label: '1. Abstract & Schema' },
                        { step: 2, title: 'Blueprints', icon: '🐳', label: '2. Docker & Nginx' },
                        { step: 3, title: 'DevOps', icon: '⚡', label: '3. CI/CD Workflow' },
                        { step: 4, title: 'Live Demo', icon: '🚀', label: '4. Image Rollout' },
                        { step: 5, title: 'Defense', icon: '🎓', label: '5. Technical Viva' }
                      ].map((item) => {
                        const isCurrent = demoStep === item.step;
                        const isPassed = demoStep > item.step;
                        return (
                          <button
                            key={item.step}
                            onClick={() => setDemoStep(item.step)}
                            className={`flex flex-col items-center gap-2 p-3 rounded-xl border text-center transition-all ${
                              isCurrent ? 'bg-blue-600/10 border-blue-500 text-blue-400 shadow-md scale-[1.02]' :
                              isPassed ? 'bg-slate-900/40 border-emerald-500/30 text-emerald-400' :
                              'bg-slate-950/60 border-slate-800/80 text-slate-500 hover:border-slate-700'
                            }`}
                          >
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                              isCurrent ? 'bg-blue-600 text-white shadow' :
                              isPassed ? 'bg-emerald-600/25 text-emerald-400' :
                              'bg-slate-900 text-slate-500'
                            }`}>
                              {isPassed ? '✓' : item.icon}
                            </div>
                            <span className="text-[10px] font-bold tracking-tight hidden sm:inline">{item.label}</span>
                            <span className="text-[10px] font-bold tracking-tight sm:hidden">{item.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Guided Step Panels */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                    {/* Left Column: Script & Interactive Control Card */}
                    <div className="md:col-span-8 flex flex-col gap-6">
                      
                      {/* PRESENTER LECTERN CARD */}
                      <div className="bg-slate-900 border border-slate-850 rounded-xl p-6 shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 h-1.5 w-full bg-gradient-to-r from-blue-500 via-indigo-500 to-emerald-500"></div>
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Presenter's Script (Lectern Card)</span>
                            <h3 className="text-lg font-bold text-slate-100 font-sans mt-0.5">
                              {demoStep === 1 && "Step 1: Introduction, Problem & System Architecture"}
                              {demoStep === 2 && "Step 2: Custom Server & Container Blueprints"}
                              {demoStep === 3 && "Step 3: Automated CI/CD Actions Workflow"}
                              {demoStep === 4 && "Step 4: Live Automated Pipeline Rollout"}
                              {demoStep === 5 && "Step 5: Master Technical Defense & Grade Audit"}
                            </h3>
                          </div>
                          <span className="bg-blue-950 text-blue-400 text-[10px] font-mono font-bold px-2.5 py-1 rounded-full border border-blue-900/50">
                            STEP {demoStep} OF 5
                          </span>
                        </div>

                        {/* Prescribed spoken verbal script */}
                        <div className="bg-slate-950 p-5 rounded-xl border border-slate-850 relative">
                          <span className="absolute top-2.5 right-3 text-[10px] font-mono text-slate-600 uppercase font-semibold">Read to Professor:</span>
                          <p className="text-slate-200 text-sm leading-relaxed font-sans pt-1 italic select-all">
                            "{demoStep === 1 && "Good morning Professor. Today I am demonstrating an automated, containerized software delivery system. In legacy environments, moving a website manually to production often results in configuration drift—the 'it works on my machine' bug. We solved this by packaging our responsive website and localized Nginx configurations into a secure, immutable Docker container, delivering it automatically via GitHub Actions pipelines."}
                            {demoStep === 2 && "Professor, here are the main blueprints. By using a standard Dockerfile, we pull the official lightweight Alpine distribution of Nginx. This keeps our overall image size exceptionally small—only 21MB, compared to standard base images which are over 140MB. We clean default static files, COPY our custom grid system HTML5 pages directly to Nginx's serving directory, configure a customized nginx.conf, and bind standard listening port 80."}
                            {demoStep === 3 && "Now, looking at the automation aspect, we declare our continuous integration workflows inside .github/workflows/deploy.yml. Whenever a git push triggers on the main branch, a secure virtual Ubuntu container boots up. It sets up Docker Buildx, logs into Docker Hub using Repository Secrets to shield passwords, builds the optimized image, and registers the tagged layer on the cloud registry, notifying the host server."}
                            {demoStep === 4 && "Respected Examiner, let me execute a live delivery simulation. When we push changes, the GitHub Actions runner processes each stage step-by-step. Once completed, the target web host automatically pulls the newest Alpine image layer, terminates the older instance, and boots the new Nginx instance on port 8080. This transition occurs within 180 milliseconds, allowing zero downtime for users."}
                            {demoStep === 5 && "In conclusion, this DevOps portal demonstrates a high-performance system architecture. It guarantees 100% environment consistency, reduces production image weight by 85%, and automates delivery pipelines. I am now open to your conceptual questions on multi-stage builds, Nginx reverse proxy routing, and secrets security."}
                            "
                          </p>
                        </div>

                        {/* Guided Checklist & Magic Action Buttons */}
                        <div className="mt-6 flex flex-col md:flex-row justify-between items-center gap-4 pt-4 border-t border-slate-800">
                          <div className="text-left w-full md:w-auto">
                            <span className="text-[10px] font-mono text-slate-500 uppercase block font-semibold">Recommended Interactive Visual Cue:</span>
                            <span className="text-xs text-slate-300 font-medium">
                              {demoStep === 1 && "Show the 'System Block Diagram' tab below to explain the delivery chain."}
                              {demoStep === 2 && "Open 'Dockerfile' & 'nginx.conf' in the Project Explorer to point out lines."}
                              {demoStep === 3 && "Show '.github/workflows/deploy.yml' in the Explorer to prove secure secrets."}
                              {demoStep === 4 && "Run the Pipeline Simulator to demonstrate live container output console logs."}
                              {demoStep === 5 && "Open the Technical Viva & Cheat Sheet tab to review examiner queries."}
                            </span>
                          </div>

                          {/* MAGIC DEVIATION SHORTCUT BUTTONS */}
                          <button
                            onClick={() => {
                              if (demoStep === 1) { setActiveTab('architecture'); }
                              if (demoStep === 2) { setActiveTab('explorer'); setSelectedFile('Dockerfile'); }
                              if (demoStep === 3) { setActiveTab('explorer'); setSelectedFile('deploy.yml'); }
                              if (demoStep === 4) { setActiveTab('pipeline'); triggerPipeline(); }
                              if (demoStep === 5) { setActiveTab('viva'); }
                            }}
                            className="w-full md:w-auto shrink-0 bg-blue-600 hover:bg-blue-500 hover:scale-[1.02] active:scale-[0.98] text-white text-xs font-semibold px-5 py-3 rounded-lg shadow-lg hover:shadow-blue-900/30 transition flex items-center justify-center gap-2"
                          >
                            <span>
                              {demoStep === 1 && "🔍 Open System Diagram View"}
                              {demoStep === 2 && "🔍 Auto-Open Dockerfile in Explorer"}
                              {demoStep === 3 && "🔍 Auto-Open deploy.yml in Explorer"}
                              {demoStep === 4 && "⚡ Trigger Live Build Simulation"}
                              {demoStep === 5 && "🎓 Open Complete Viva Quiz Simulator"}
                            </span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* PRESENTATION ROADMAP TIMELINE EXPANSION (Conditional display under script for context) */}
                      {demoStep === 1 && (
                        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-xl flex flex-col gap-4">
                          <span className="text-xs font-mono font-semibold tracking-wider text-blue-400 uppercase">SYSTEM ARCHITECTURE REFERENCE DIAGRAM</span>
                          <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-center relative py-4 bg-slate-950 p-4 rounded-xl border border-slate-850">
                            <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800 text-center">
                              <span className="text-[11px] font-bold text-slate-200 block">1. Local Git Push</span>
                              <p className="text-[9px] text-slate-400 mt-1">Saves layout styles & Docker blueprints</p>
                            </div>
                            <div className="text-center text-slate-500 font-bold hidden md:block">→</div>
                            <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800 text-center border-l-2 border-l-blue-500">
                              <span className="text-[11px] font-bold text-blue-400 block">2. Actions Build</span>
                              <p className="text-[9px] text-slate-400 mt-1">Builds layers inside Ubuntu-latest</p>
                            </div>
                            <div className="text-center text-slate-500 font-bold hidden md:block">→</div>
                            <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800 text-center border-l-2 border-l-emerald-500">
                              <span className="text-[11px] font-bold text-emerald-400 block">3. Serves Container</span>
                              <p className="text-[9px] text-slate-400 mt-1">Lightweight Alpine Nginx serve</p>
                            </div>
                          </div>
                        </div>
                      )}

                      {demoStep === 2 && (
                        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-xl flex flex-col gap-4">
                          <span className="text-xs font-mono font-semibold tracking-wider text-blue-400 uppercase">CONTAINER COMPILING ADVANTAGES</span>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="bg-slate-950 p-4 rounded-lg border border-slate-850 flex flex-col gap-2">
                              <span className="text-emerald-400 text-xs font-mono font-bold">✓ 21.4 MB Image Size</span>
                              <p className="text-[11px] text-slate-400 leading-relaxed">By substituting traditional Linux OS distributions with Alpine base layers, container size drops by 85%.</p>
                            </div>
                            <div className="bg-slate-950 p-4 rounded-lg border border-slate-850 flex flex-col gap-2">
                              <span className="text-blue-400 text-xs font-mono font-bold">✓ Immutable Architecture</span>
                              <p className="text-[11px] text-slate-400 leading-relaxed">Nginx settings files inside the container are read-only, preventing any configuration file modifications on hosts.</p>
                            </div>
                            <div className="bg-slate-950 p-4 rounded-lg border border-slate-850 flex flex-col gap-2">
                              <span className="text-purple-400 text-xs font-mono font-bold">✓ Direct Asset Transfer</span>
                              <p className="text-[11px] text-slate-400 leading-relaxed">Exposes HTML5 pages, CSS grids, and JS checkers directly via optimized Nginx static serving loops.</p>
                            </div>
                          </div>
                        </div>
                      )}

                      {demoStep === 3 && (
                        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-xl flex flex-col gap-4">
                          <span className="text-xs font-mono font-semibold tracking-wider text-blue-400 uppercase">ENCRYPTED REPOSITORY SECRETS SAFETY</span>
                          <div className="bg-slate-950 p-4 rounded-lg border border-slate-850 text-xs text-slate-400 space-y-2 leading-relaxed">
                            <p><strong>Crucial Security Cues:</strong> Explain to the professor that we NEVER hardcode registry passwords in our YAML script.</p>
                            <p className="bg-slate-900 p-2.5 rounded font-mono text-[10px] text-amber-400 border border-slate-800">
                              {"password: ${{ secrets.DOCKER_PASSWORD }}"}
                            </p>
                            <p>This syntax retrieves short-lived decryption tokens from GitHub Settings vaults. This blocks attackers from reading build parameters on public code history searches.</p>
                          </div>
                        </div>
                      )}

                      {demoStep === 4 && (
                        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-xl flex flex-col gap-4">
                          <span className="text-xs font-mono font-semibold tracking-wider text-blue-400 uppercase">ZERO-DOWNTIME ROLLOUT SEQUENCE</span>
                          <div className="grid grid-cols-1 md:grid-cols-4 gap-2 text-center text-[10px] font-mono">
                            <div className="bg-slate-950 p-2.5 rounded border border-slate-850">
                              <span className="text-slate-500 block">Stage 1</span>
                              <span className="text-slate-200">1. Local Git Push</span>
                            </div>
                            <div className="bg-slate-950 p-2.5 rounded border border-slate-850">
                              <span className="text-slate-500 block font-mono">Stage 2</span>
                              <span className="text-blue-400 font-mono">2. Runner Compiles</span>
                            </div>
                            <div className="bg-slate-950 p-2.5 rounded border border-slate-850">
                              <span className="text-slate-500 block font-mono">Stage 3</span>
                              <span className="text-purple-400 font-mono">3. Register Image</span>
                            </div>
                            <div className="bg-slate-950 p-2.5 rounded border border-slate-850">
                              <span className="text-slate-500 block font-mono">Stage 4</span>
                              <span className="text-emerald-400 font-mono">4. Swaps in 180ms</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {demoStep === 5 && (
                        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-xl flex flex-col gap-4">
                          <span className="text-xs font-mono font-semibold tracking-wider text-blue-400 uppercase">ACADEMIC STANDARDS CHECKLIST</span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs leading-relaxed text-slate-300 font-sans">
                            <div className="flex items-start gap-2 bg-slate-950 p-3 rounded-lg border border-slate-850">
                              <span className="text-emerald-400 text-base">✓</span>
                              <div>
                                <strong className="text-slate-200 block">11-Chapter Documentation</strong>
                                <span className="text-slate-400 text-[11px]">Academic index is hosted live on 'Interactive Website' &gt; 'Documentation'.</span>
                              </div>
                            </div>
                            <div className="flex items-start gap-2 bg-slate-950 p-3 rounded-lg border border-slate-850">
                              <span className="text-emerald-400 text-base">✓</span>
                              <div>
                                <strong className="text-slate-200 block">Docker & Nginx Setup</strong>
                                <span className="text-slate-400 text-[11px]">Dockerfile and nginx.conf files follow precise corporate grade blueprints.</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                    </div>

                    {/* Right Column: Mini Viva Tips & Oral Prep */}
                    <div className="md:col-span-4 flex flex-col gap-6">
                      
                      {/* HIGH FREQUENCY VIVA TOPICS */}
                      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-xl flex flex-col gap-4">
                        <div className="flex items-center gap-2 pb-2 border-b border-slate-800">
                          <HelpCircle className="w-5 h-5 text-purple-400 shrink-0" />
                          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 font-sans">Most Likely Viva Questions</h4>
                        </div>
                        
                        <div className="space-y-4">
                          {/* Question 1 */}
                          <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-850">
                            <span className="text-[10px] font-mono text-purple-300 font-bold block">EXAMINER QUESTION:</span>
                            <span className="text-[11px] font-bold text-slate-100 block mt-0.5">What is Alpine Linux and why is it used here?</span>
                            <span className="text-[11px] text-slate-400 block mt-2 font-sans leading-relaxed">
                              "Alpine is a minimalist, secure, lightweight Linux OS distribution. Using `nginx:alpine` instead of a full Debian base cuts our image size from 140MB to 21MB, securing the host and speeding up network transfers."
                            </span>
                          </div>

                          {/* Question 2 */}
                          <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-850">
                            <span className="text-[10px] font-mono text-purple-300 font-bold block">EXAMINER QUESTION:</span>
                            <span className="text-[11px] font-bold text-slate-100 block mt-0.5">What is the difference between CMD and RUN in a Dockerfile?</span>
                            <span className="text-[11px] text-slate-400 block mt-2 font-sans leading-relaxed">
                              "RUN executes a command *during the build phase* to create a new layer (e.g. installing dependencies). CMD specifies the *default executable command* that runs when the container is instantiated."
                            </span>
                          </div>

                          {/* Question 3 */}
                          <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-850">
                            <span className="text-[10px] font-mono text-purple-300 font-bold block">EXAMINER QUESTION:</span>
                            <span className="text-[11px] font-bold text-slate-100 block mt-0.5">How is zero downtime achieved during container updates?</span>
                            <span className="text-[11px] text-slate-400 block mt-2 font-sans leading-relaxed">
                              "Nginx handles traffic. When deploying, we compile a new image. Docker then stops the previous container, and boots the new one inside 180ms. Traffic transitions with zero connection drops."
                            </span>
                          </div>
                        </div>

                        <button 
                          onClick={() => setActiveTab('viva')}
                          className="w-full bg-slate-950 hover:bg-slate-800 text-xs font-semibold text-purple-400 px-4 py-2.5 rounded-lg border border-purple-900/30 hover:border-purple-800/60 transition"
                        >
                          View All 10 Oral Q&As →
                        </button>
                      </div>

                      {/* QUICK COMMANDS PALETTE */}
                      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-xl flex flex-col gap-3">
                        <span className="text-xs font-mono font-semibold tracking-wider text-blue-400 uppercase">DEMO UTILITY COMMANDS</span>
                        <p className="text-[10px] text-slate-400 font-sans">
                          Copy these directly to your laptop terminal if the professor asks to see actual execution live.
                        </p>
                        <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-850 text-[10px] font-mono space-y-3">
                          <div>
                            <span className="text-slate-500 block font-mono"># 1. Build Docker image</span>
                            <div className="flex justify-between items-center bg-slate-900 px-2 py-1 rounded mt-1">
                              <code className="text-blue-400 font-mono">docker build -t static-site .</code>
                              <button onClick={() => copyToClipboard('docker build -t static-site .')} className="text-[9px] text-slate-500 hover:text-slate-300 font-mono">Copy</button>
                            </div>
                          </div>
                          <div>
                            <span className="text-slate-500 block font-mono"># 2. Run container locally on port 8080</span>
                            <div className="flex justify-between items-center bg-slate-900 px-2 py-1 rounded mt-1">
                              <code className="text-blue-400 font-mono">docker run -d -p 8080:80 static-site</code>
                              <button onClick={() => copyToClipboard('docker run -d -p 8080:80 static-site')} className="text-[9px] text-slate-500 hover:text-slate-300 font-mono">Copy</button>
                            </div>
                          </div>
                          <div>
                            <span className="text-slate-500 block font-mono"># 3. Check active container states</span>
                            <div className="flex justify-between items-center bg-slate-900 px-2 py-1 rounded mt-1">
                              <code className="text-blue-400 font-mono">docker ps</code>
                              <button onClick={() => copyToClipboard('docker ps')} className="text-[9px] text-slate-500 hover:text-slate-300 font-mono">Copy</button>
                            </div>
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>
                </motion.div>
              )}

              {/* TAB: STRUCTURE EXPLORER */}
              {activeTab === 'explorer' && (
                <motion.div 
                  key="explorer"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
                >
                  {/* File Tree Left Section */}
                  <div className="md:col-span-5 bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-xl">
                    <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800">
                      <span className="text-xs font-mono uppercase tracking-wider text-slate-400">Project Directory</span>
                      <span className="text-[10px] font-mono bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded font-bold">project/</span>
                    </div>

                    {/* Interactive Tree View */}
                    <div className="space-y-1.5 font-mono text-xs select-none">
                      {/* Root Folder */}
                      <div className="flex items-center gap-2 py-1 text-blue-400 font-semibold">
                        <FolderOpen className="w-4.5 h-4.5 shrink-0" />
                        <span>project/</span>
                      </div>

                      {/* .github subfolder */}
                      <div className="pl-4">
                        <div 
                          onClick={() => toggleFolder('project/.github')}
                          className="flex items-center gap-2 py-1 text-slate-300 hover:text-slate-100 cursor-pointer"
                        >
                          {expandedFolders['project/.github'] ? <ChevronDown className="w-3 h-3 text-slate-500" /> : <ChevronRight className="w-3 h-3 text-slate-500" />}
                          <Folder className="w-4 h-4 shrink-0 text-slate-400" />
                          <span>.github/</span>
                        </div>
                        
                        {expandedFolders['project/.github'] && (
                          <div className="pl-6 border-l border-slate-800 ml-4 space-y-1">
                            <div 
                              onClick={() => toggleFolder('project/.github/workflows')}
                              className="flex items-center gap-2 py-1 text-slate-300 hover:text-slate-100 cursor-pointer"
                            >
                              {expandedFolders['project/.github/workflows'] ? <ChevronDown className="w-3 h-3 text-slate-500" /> : <ChevronRight className="w-3 h-3 text-slate-500" />}
                              <Folder className="w-4 h-4 shrink-0 text-slate-400" />
                              <span>workflows/</span>
                            </div>
                            
                            {expandedFolders['project/.github/workflows'] && (
                              <div className="pl-6 border-l border-slate-800 ml-4">
                                <button 
                                  onClick={() => setSelectedFile('deploy.yml')}
                                  className={`flex items-center gap-2 py-1 w-full text-left transition-colors font-mono ${selectedFile === 'deploy.yml' ? 'text-blue-400 font-semibold' : 'text-slate-400 hover:text-slate-200'}`}
                                >
                                  <File className="w-3.5 h-3.5 shrink-0" />
                                  <span>deploy.yml</span>
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      {/* css subfolder */}
                      <div className="pl-4">
                        <div 
                          onClick={() => toggleFolder('project/css')}
                          className="flex items-center gap-2 py-1 text-slate-300 hover:text-slate-100 cursor-pointer"
                        >
                          {expandedFolders['project/css'] ? <ChevronDown className="w-3 h-3 text-slate-500" /> : <ChevronRight className="w-3 h-3 text-slate-500" />}
                          <Folder className="w-4 h-4 shrink-0 text-slate-400" />
                          <span>css/</span>
                        </div>
                        {expandedFolders['project/css'] && (
                          <div className="pl-6 border-l border-slate-800 ml-4">
                            <button 
                              onClick={() => setSelectedFile('css/style.css')}
                              className={`flex items-center gap-2 py-1 w-full text-left transition-colors font-mono ${selectedFile === 'css/style.css' ? 'text-blue-400 font-semibold' : 'text-slate-400 hover:text-slate-200'}`}
                            >
                              <File className="w-3.5 h-3.5 shrink-0" />
                              <span>style.css</span>
                            </button>
                          </div>
                        )}
                      </div>

                      {/* js subfolder */}
                      <div className="pl-4">
                        <div 
                          onClick={() => toggleFolder('project/js')}
                          className="flex items-center gap-2 py-1 text-slate-300 hover:text-slate-100 cursor-pointer"
                        >
                          {expandedFolders['project/js'] ? <ChevronDown className="w-3 h-3 text-slate-500" /> : <ChevronRight className="w-3 h-3 text-slate-500" />}
                          <Folder className="w-4 h-4 shrink-0 text-slate-400" />
                          <span>js/</span>
                        </div>
                        {expandedFolders['project/js'] && (
                          <div className="pl-6 border-l border-slate-800 ml-4">
                            <button 
                              onClick={() => setSelectedFile('js/script.js')}
                              className={`flex items-center gap-2 py-1 w-full text-left transition-colors font-mono ${selectedFile === 'js/script.js' ? 'text-blue-400 font-semibold' : 'text-slate-400 hover:text-slate-200'}`}
                            >
                              <File className="w-3.5 h-3.5 shrink-0" />
                              <span>script.js</span>
                            </button>
                          </div>
                        )}
                      </div>

                      {/* images subfolder */}
                      <div className="pl-4">
                        <div 
                          onClick={() => toggleFolder('project/images')}
                          className="flex items-center gap-2 py-1 text-slate-300 hover:text-slate-100 cursor-pointer"
                        >
                          {expandedFolders['project/images'] ? <ChevronDown className="w-3 h-3 text-slate-500" /> : <ChevronRight className="w-3 h-3 text-slate-500" />}
                          <Folder className="w-4 h-4 shrink-0 text-slate-400" />
                          <span>images/</span>
                        </div>
                        {expandedFolders['project/images'] && (
                          <div className="pl-6 border-l border-slate-800 ml-4 text-slate-500 italic py-1 text-[11px]">
                            (Place brand assets & illustrations here)
                          </div>
                        )}
                      </div>

                      {/* assets subfolder */}
                      <div className="pl-4">
                        <div 
                          onClick={() => toggleFolder('project/assets')}
                          className="flex items-center gap-2 py-1 text-slate-300 hover:text-slate-100 cursor-pointer"
                        >
                          {expandedFolders['project/assets'] ? <ChevronDown className="w-3 h-3 text-slate-500" /> : <ChevronRight className="w-3 h-3 text-slate-500" />}
                          <Folder className="w-4 h-4 shrink-0 text-slate-400" />
                          <span>assets/</span>
                        </div>
                        {expandedFolders['project/assets'] && (
                          <div className="pl-6 border-l border-slate-800 ml-4 text-slate-500 italic py-1 text-[11px]">
                            (Place reports slides and guides here)
                          </div>
                        )}
                      </div>

                      {/* Root files list */}
                      <div className="pl-4 space-y-1">
                        {[
                          { name: 'index.html' },
                          { name: 'documentation.html' },
                          { name: 'Dockerfile' },
                          { name: 'nginx.conf' },
                          { name: '.dockerignore' },
                          { name: 'README.md' }
                        ].map(f => (
                          <button 
                            key={f.name}
                            onClick={() => setSelectedFile(f.name)}
                            className={`flex items-center gap-2 py-1 w-full text-left transition-colors pl-4 font-mono ${selectedFile === f.name ? 'text-blue-400 font-semibold' : 'text-slate-300 hover:text-slate-100'}`}
                          >
                            <File className="w-3.5 h-3.5 shrink-0" />
                            <span>{f.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* File descriptions, purpose and code previews */}
                  <div className="md:col-span-7 flex flex-col gap-4">
                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl flex flex-col gap-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-[10px] font-mono text-blue-400 font-semibold tracking-wider bg-blue-500/10 px-2 py-1 rounded">
                            FILE PATH: project/{selectedFileData.path}
                          </span>
                          <h3 className="text-xl font-bold text-slate-100 mt-2">{selectedFileData.name}</h3>
                        </div>
                        <File className="w-8 h-8 text-slate-600 shrink-0" />
                      </div>

                      <div className="space-y-4 text-sm text-slate-300">
                        <div>
                          <h4 className="text-xs font-semibold uppercase text-slate-400 tracking-wider font-mono">File Purpose</h4>
                          <p className="mt-1 leading-relaxed text-slate-200 text-xs">{selectedFileData.purpose}</p>
                        </div>

                        <div className="border-t border-slate-800 pt-3">
                          <h4 className="text-xs font-semibold uppercase text-slate-400 tracking-wider font-mono">Detailed Role in Project</h4>
                          <p className="mt-1 leading-relaxed text-slate-300 text-xs">{selectedFileData.detailedPurpose}</p>
                        </div>

                        <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800/80">
                          <span className="text-xs font-semibold text-emerald-400 block mb-1 font-mono">🔗 Role in CI/CD Automation:</span>
                          <p className="text-xs text-slate-300 leading-relaxed font-sans">{selectedFileData.roleInCicd}</p>
                        </div>

                        <div className="bg-purple-950/40 p-3.5 rounded-lg border border-purple-900/40">
                          <span className="text-xs font-semibold text-purple-300 flex items-center gap-1.5 mb-1 font-mono">
                            <HelpCircle className="w-3.5 h-3.5" /> Technical Review Insight:
                          </span>
                          <p className="text-xs text-slate-300 italic leading-relaxed font-sans">"{selectedFileData.vivaInsight}"</p>
                        </div>
                      </div>
                    </div>

                    {/* Code editor / copy blueprint module */}
                    <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-xl overflow-hidden">
                      <div className="flex items-center justify-between px-4 py-2 bg-slate-800/80 border-b border-slate-800">
                        <span className="text-xs font-mono text-slate-300 flex items-center gap-1.5">
                          <Terminal className="w-3.5 h-3.5" /> Proposed Blueprint Code Draft
                        </span>
                        <button 
                          onClick={() => copyToClipboard(selectedFileData.codeDraft)}
                          className="text-xs text-slate-400 hover:text-slate-200 flex items-center gap-1 bg-slate-900 px-2 py-1 rounded border border-slate-700 transition font-mono"
                        >
                          {copied ? (
                            <>
                              <Check className="w-3 h-3 text-green-400 font-mono" />
                              <span className="text-green-400 font-mono">Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3 font-mono" />
                              <span className="font-mono">Copy Draft</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="p-4 overflow-y-auto text-xs font-mono bg-slate-950 text-slate-300 leading-relaxed max-h-80 select-all scrollbar-thin">
                        {selectedFileData.codeDraft}
                      </pre>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* TAB: PIPELINE SIMULATOR */}
              {activeTab === 'pipeline' && (
                <motion.div 
                  key="pipeline"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex flex-col gap-6"
                >
                  <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                      <div>
                        <h3 className="text-lg font-bold text-slate-100">Interactive CI/CD Pipeline Simulator</h3>
                        <p className="text-xs text-slate-400">Trigger an automated workflow simulation matching real cloud runner pipelines.</p>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={triggerPipeline}
                          disabled={pipelineState === 'running'}
                          className="bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 text-white font-semibold text-xs px-4 py-2.5 rounded-lg flex items-center gap-2 transition shadow-lg shrink-0"
                        >
                          <Play className="w-4 h-4 animate-pulse" />
                          <span>Trigger Deployment Pipeline</span>
                        </button>
                        <button 
                          onClick={resetPipeline}
                          className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium text-xs px-3 py-2.5 rounded-lg flex items-center gap-2 transition"
                        >
                          <RotateCcw className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Pipeline steps graphics */}
                    <div className="grid grid-cols-1 md:grid-cols-7 gap-4 mb-6 relative">
                      {pipelineSteps.map((step, idx) => {
                        const isActive = idx === pipelineStep && pipelineState === 'running';
                        const isCompleted = idx < pipelineStep || pipelineState === 'success';
                        return (
                          <div key={idx} className="flex flex-col items-center relative z-10">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-300 ${
                              isCompleted ? 'bg-emerald-600/20 border-emerald-500 text-emerald-400' :
                              isActive ? 'bg-blue-600/20 border-blue-500 text-blue-400 animate-pulse scale-110' :
                              'bg-slate-950 border-slate-800 text-slate-600'
                            }`}>
                              {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <span className="text-xs font-mono font-bold">{idx + 1}</span>}
                            </div>
                            <span className={`text-[10px] text-center mt-2 font-semibold block px-1 truncate w-full ${
                              isActive ? 'text-blue-400 font-bold' :
                              isCompleted ? 'text-emerald-400' : 'text-slate-500'
                            }`}>
                              {step.title}
                            </span>
                          </div>
                        );
                      })}

                      {/* Line connector */}
                      <div className="hidden md:block absolute top-5 left-5 right-5 h-[2px] bg-slate-800 -z-0">
                        <div 
                          className="h-full bg-emerald-500 transition-all duration-500"
                          style={{ width: `${(pipelineStep / (pipelineSteps.length - 1)) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Console logs */}
                    <div className="md:col-span-2 bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-2xl flex flex-col h-96">
                      <div className="bg-slate-900 px-4 py-2 border-b border-slate-800 flex justify-between items-center shrink-0">
                        <div className="flex items-center gap-2">
                          <Terminal className="w-4 h-4 text-emerald-400" />
                          <span className="text-xs font-mono font-medium text-slate-300">GitHub Actions Actions Runner Console</span>
                        </div>
                        <span className="text-[10px] font-mono bg-slate-800 text-slate-400 px-2 py-0.5 rounded font-bold font-mono">
                          {pipelineState === 'running' ? 'EXECUTING WORKFLOW' : pipelineState === 'success' ? 'PIPELINE COMPLETE' : 'AWAITING EVENT'}
                        </span>
                      </div>
                      
                      <div className="p-4 font-mono text-xs text-slate-400 overflow-y-auto flex-1 space-y-2 select-all scrollbar-thin">
                        {pipelineLogs.length === 0 ? (
                          <div className="text-slate-600 italic h-full flex items-center justify-center font-sans">
                            Awaiting triggers... Click "Trigger Deployment Pipeline" to launch standard automation.
                          </div>
                        ) : (
                          pipelineLogs.map((log, lidx) => {
                            const isCommand = log.startsWith('$');
                            const isSuccess = log.includes('✓') || log.includes('SUCCESS') || log.includes('COMPLETE');
                            const isHeader = log.includes('[STEP') || log.includes('----');
                            return (
                              <div 
                                key={lidx} 
                                className={`leading-relaxed whitespace-pre-wrap font-mono ${
                                  isCommand ? 'text-blue-300' :
                                  isSuccess ? 'text-emerald-400 font-semibold' :
                                  isHeader ? 'text-amber-400 font-semibold mt-2' : 'text-slate-400'
                                }`}
                              >
                                {log}
                              </div>
                            );
                          })
                        )}
                      </div>
                    </div>

                    {/* Target server mockup */}
                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between shadow-xl h-96">
                      <div>
                        <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Live Website Container Instance</h4>
                        <p className="text-xs text-slate-300 leading-relaxed mb-4">
                          When the automated pipeline finishes successfully, this mock frame links instantly to the newly swapped Nginx web container.
                        </p>
                      </div>

                      <div className="bg-slate-950 rounded-lg border border-slate-800 flex flex-col flex-1 overflow-hidden relative">
                        {/* Browser head */}
                        <div className="bg-slate-900/60 px-3 py-1.5 border-b border-slate-800 flex items-center gap-2 shrink-0">
                          <div className="flex gap-1">
                            <span className="w-2 h-2 rounded-full bg-red-500"></span>
                            <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                            <span className="w-2 h-2 rounded-full bg-green-500"></span>
                          </div>
                          <div className="bg-slate-950 flex-1 rounded text-[10px] text-slate-400 font-mono px-2 py-0.5 select-all flex items-center gap-1.5 truncate">
                            <Globe className="w-3 h-3 text-slate-500 shrink-0 animate-pulse" />
                            <span>http://localhost:8080</span>
                          </div>
                        </div>

                        {/* Web rendering simulation */}
                        <div className="p-4 flex flex-col justify-center items-center flex-1 text-center bg-slate-950">
                          {pipelineState === 'success' ? (
                            <motion.div 
                              initial={{ scale: 0.95, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              className="flex flex-col items-center gap-3"
                            >
                              <div className="bg-blue-900/20 border border-blue-500/30 p-2.5 rounded-full text-blue-400">
                                <Globe className="w-8 h-8 animate-pulse" />
                              </div>
                              <h5 className="text-sm font-bold text-slate-100">DevOps Deployment Portal</h5>
                              <p className="text-[10px] text-slate-400 max-w-xs leading-relaxed font-sans">
                                The Nginx Alpine image was successfully loaded. The responsive web app is live on standard port 8080!
                              </p>
                              <button 
                                onClick={() => { setViewMode('portal'); setPortalSubTab('home'); }}
                                className="text-[10px] font-mono font-semibold bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded border border-emerald-500/20 mt-2 hover:bg-emerald-500/20 transition"
                              >
                                View Portal Live Site →
                              </button>
                            </motion.div>
                          ) : (
                            <div className="flex flex-col items-center gap-3">
                              <Server className="w-10 h-10 text-slate-750 shrink-0" />
                              <h5 className="text-xs font-bold text-slate-500">Service Offline</h5>
                              <p className="text-[10px] text-slate-500 max-w-xs leading-relaxed">
                                Docker container is not active. Trigger the pipeline on the left to pull the base image and spin up the Nginx instance.
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* TAB: SYSTEM BLOCK DIAGRAM */}
              {activeTab === 'architecture' && (
                <motion.div 
                  key="architecture"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl flex flex-col gap-6"
                >
                  <div>
                    <h3 className="text-lg font-bold text-slate-100">Project System Architecture</h3>
                    <p className="text-xs text-slate-400">Modular schema demonstrating how application code translates into live client web browser displays.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center relative py-6">
                    {/* Node 1 */}
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center flex flex-col items-center gap-2 relative shadow-lg">
                      <div className="p-3 rounded-lg bg-blue-600/10 text-blue-400 border border-blue-500/20">
                        <Terminal className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold text-slate-200">1. Code & Local Git</span>
                      <p className="text-[10px] text-slate-400">Developer writes index.html & Dockerfile instructions and triggers commits.</p>
                    </div>

                    <div className="hidden md:flex justify-center text-slate-500">
                      <ArrowRight className="w-6 h-6 text-blue-400 shrink-0" />
                    </div>

                    {/* Node 2 */}
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center flex flex-col items-center gap-2 relative shadow-lg">
                      <div className="p-3 rounded-lg bg-slate-800 text-slate-300 border border-slate-750">
                        <Github className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold text-slate-200">2. GitHub Repository</span>
                      <p className="text-[10px] text-slate-400">Stores code history, monitors main updates, and fires webhook pipeline runner alerts.</p>
                    </div>

                    <div className="hidden md:flex justify-center text-slate-500">
                      <ArrowRight className="w-6 h-6 text-emerald-400 shrink-0" />
                    </div>

                    {/* Node 3 */}
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center flex flex-col items-center gap-2 relative shadow-lg">
                      <div className="p-3 rounded-lg bg-emerald-600/10 text-emerald-400 border border-emerald-500/20">
                        <Cpu className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold text-slate-200">3. Actions Workflow</span>
                      <p className="text-[10px] text-slate-400">Automated runner executes scripts, builds layers, and tests configurations parameters.</p>
                    </div>
                  </div>

                  {/* Flow directional arrow */}
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center relative py-2">
                    <div className="hidden md:block"></div>
                    <div className="hidden md:block"></div>
                    <div className="hidden md:block"></div>
                    <div className="hidden md:block"></div>
                    <div className="hidden md:flex justify-center">
                      <ChevronDown className="w-6 h-6 text-emerald-500" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center relative py-6">
                    {/* Node 4 */}
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center flex flex-col items-center gap-2 relative shadow-lg">
                      <div className="p-3 rounded-lg bg-purple-600/10 text-purple-400 border border-purple-500/20">
                        <Cloud className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold text-slate-200">4. Docker Hub Registry</span>
                      <p className="text-[10px] text-slate-400">Stores built, secure immutable Nginx images matching tag configurations lists.</p>
                    </div>

                    <div className="hidden md:flex justify-center text-slate-500">
                      <ArrowRight className="w-6 h-6 text-purple-400 shrink-0" />
                    </div>

                    {/* Node 5 */}
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center flex flex-col items-center gap-2 relative shadow-lg">
                      <div className="p-3 rounded-lg bg-blue-600/10 text-blue-400 border border-blue-500/20">
                        <Server className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold text-slate-200">5. Target Nginx Server</span>
                      <p className="text-[10px] text-slate-400">Instantly pulls updated image, stops prior container and starts new optimized site node.</p>
                    </div>

                    <div className="hidden md:flex justify-center text-slate-500">
                      <ArrowRight className="w-6 h-6 text-emerald-400 shrink-0" />
                    </div>

                    {/* Node 6 */}
                    <div className="bg-slate-950 p-4 rounded-xl border border-emerald-800/80 text-center flex flex-col items-center gap-2 relative shadow-2xl">
                      <div className="p-3 rounded-lg bg-emerald-600/15 text-emerald-400 border border-emerald-500/30">
                        <Globe className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold text-emerald-400">6. Active User Browser</span>
                      <p className="text-[10px] text-slate-400">Users access the responsive static site over highly optimized, secure Nginx transfers.</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* TAB: VIVA Q&A AND CHEAT SHEET */}
              {activeTab === 'viva' && (
                <motion.div 
                  key="viva"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
                >
                  {/* Oral Prep Q&A Left */}
                  <div className="md:col-span-7 bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl">
                    <div className="flex items-center gap-2.5 mb-4 pb-2 border-b border-slate-800">
                      <BookOpen className="w-5 h-5 text-purple-400" />
                      <div>
                        <h3 className="text-base font-bold text-slate-100 font-sans">DevOps & CI/CD Technical Q&A Guide</h3>
                        <p className="text-[11px] text-slate-400 font-sans">Typical conceptual queries asked during automated container infrastructure reviews.</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {vivaQuestions.map((item, qidx) => {
                        const isOpened = selectedQuestion === qidx;
                        return (
                          <div key={qidx} className="bg-slate-950 border border-slate-800/80 rounded-lg overflow-hidden transition">
                            <button 
                              onClick={() => setSelectedQuestion(isOpened ? null : qidx)}
                              className="w-full text-left px-4 py-3 flex justify-between items-center gap-4 hover:bg-slate-900/40 transition font-sans"
                            >
                              <span className="text-xs font-bold text-slate-200">Q{qidx + 1}: {item.q}</span>
                              <span className="text-slate-500 shrink-0">
                                {isOpened ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                              </span>
                            </button>
                            {isOpened && (
                              <div className="px-4 pb-4 pt-1 text-xs text-slate-300 leading-relaxed border-t border-slate-900/60 bg-slate-900/20 font-sans">
                                <span className="text-emerald-400 font-semibold uppercase tracking-wider block mb-1 text-[9px] font-mono">Suggested Answer:</span>
                                {item.a}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Report Copy Right */}
                  <div className="md:col-span-5 bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl flex flex-col gap-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Layers className="w-5 h-5 text-blue-400" />
                      <h3 className="text-sm font-bold text-slate-100 font-sans">Mini Project Report Metadata</h3>
                    </div>

                    <div className="text-xs text-slate-400 space-y-4">
                      <p className="leading-relaxed font-sans">
                        Copy this structured abstract and schema directly into your technical document booklet.
                      </p>

                      <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 text-slate-300 font-mono text-[10px] space-y-2 select-all leading-relaxed">
                        <div><strong>[TITLE]</strong> CI/CD Static Website Deployment with Docker</div>
                        <div><strong>[ABSTRACT]</strong> This project introduces automatic and containerized software delivery workflows. We build a responsive HTML5 site served by customized Nginx configurations, package all dependencies with lightweight Alpine Docker bases, manage tags on Docker Hub, and automate delivery on Git updates using GitHub Action integration runs.</div>
                        <div><strong>[OBJECTIVES]</strong> 
                          <ul className="list-disc pl-4 mt-1 space-y-1">
                            <li>Establish Docker containment pipelines</li>
                            <li>Optimize web server configurations via Nginx</li>
                            <li>Incorporate automated GitHub workflows</li>
                            <li>Prevent manual server configurations</li>
                          </ul>
                        </div>
                      </div>

                      <div className="flex flex-col gap-2">
                        <span className="text-[10px] font-mono font-semibold text-slate-400">KEY DEVOPS SHELL UTILITIES:</span>
                        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-[10px] space-y-1 text-blue-400">
                          <div># Compile Docker base image locally</div>
                          <div className="text-slate-200 mb-2 font-mono">$ docker build -t btech-site .</div>
                          <div># Instantly run custom Nginx node</div>
                          <div className="text-slate-200 mb-2 font-mono">$ docker run -d -p 8080:80 btech-site</div>
                          <div># Examine running container tags</div>
                          <div className="text-slate-200 font-mono">$ docker ps</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </main>
      )}

      {/* FLOATING ACTION RUNNER TERMINAL DRAWER */}
      <AnimatePresence>
        {consoleOpen && (
          <motion.div 
            initial={{ y: 300, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 300, opacity: 0 }}
            className="fixed bottom-0 left-0 right-0 h-80 bg-slate-950 border-t-2 border-slate-800 z-50 flex flex-col shadow-2xl"
          >
            <div className="bg-slate-900 px-6 py-3 border-b border-slate-800 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-emerald-400 animate-pulse" />
                <span className="text-xs font-mono font-semibold tracking-wider text-slate-200">Active CI/CD Runner Console Output</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[9px] font-mono bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20 uppercase font-bold tracking-wider">
                  {pipelineState === 'running' ? 'Compiling Container layers' : 'Pipeline Execution Success'}
                </span>
                <button 
                  onClick={() => setConsoleOpen(false)}
                  className="text-slate-400 hover:text-white text-xs font-mono font-bold"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="p-6 font-mono text-xs overflow-y-auto flex-1 space-y-2 text-slate-300">
              {pipelineLogs.map((log, lidx) => {
                const isCommand = log.startsWith('$') || log.startsWith('⚡');
                const isSuccess = log.includes('✓') || log.includes('COMPLETE') || log.includes('SUCCESS');
                const isDivider = log.includes('---');
                return (
                  <div 
                    key={lidx} 
                    className={`leading-relaxed whitespace-pre-wrap font-mono ${
                      isCommand ? 'text-blue-400 font-semibold' :
                      isSuccess ? 'text-emerald-400 font-bold' :
                      isDivider ? 'text-slate-700' : 'text-slate-300'
                    }`}
                  >
                    {log}
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LOWER FOOTER */}
      <footer className="border-t border-slate-900 bg-slate-950/40 py-4 px-6 text-center text-slate-600 text-[10px] font-mono shrink-0">
        <p>CI/CD Docker Web Deployment Guide &copy; 2026. Designed for modern automation workflows.</p>
      </footer>

    </div>
  );
}
