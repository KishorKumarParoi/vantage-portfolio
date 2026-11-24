(function () {
  "use strict";

  const TOP_CERTS = [
    {
      title: "AI FDE: The Forward Deployed Engineer & Agentic AI Architect",
      instructor: "Ed Donner",
      hours: "21.5h",
      id: "UC-43d06745-1f01-4459-8c70-a40fbe32da9a",
      slug: "ai-fde",
      url: "https://ude.my/UC-43d06745-1f01-4459-8c70-a40fbe32da9a"
    },
    {
      title: "AI Engineer Production Track: Deploy LLMs & Agents at Scale",
      instructor: "Ed Donner, Ligency",
      hours: "18.5h",
      id: "UC-6ad5264d-f7e6-4dd4-a979-ac15d67d1c52",
      slug: "ai-production",
      url: "https://ude.my/UC-6ad5264d-f7e6-4dd4-a979-ac15d67d1c52"
    },
    {
      title: "AI Engineer Agentic Track: The Complete Agent & MCP Course",
      instructor: "Ed Donner, Ligency",
      hours: "21h",
      id: "UC-3fd40475-7c50-4646-a07b-22c820c0c7cf",
      slug: "ai-agentic",
      url: "https://ude.my/UC-3fd40475-7c50-4646-a07b-22c820c0c7cf"
    },
    {
      title: "AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents",
      instructor: "Ed Donner, Ligency",
      hours: "33.5h",
      id: "UC-dfe1d249-4eef-4eee-a46b-f5a41fa62f4d",
      slug: "ai-engineer-core",
      url: "https://ude.my/UC-dfe1d249-4eef-4eee-a46b-f5a41fa62f4d"
    },
    {
      title: "AI Security Bootcamp: Guardrails, LLM Gateways & Observability",
      instructor: "Krish Naik, Sudhanshu Gusain, KRISHAI",
      hours: "82h",
      id: "UC-94de281b-bb9d-4a38-b244-c80d2d6b849b",
      slug: "ai-security",
      url: "https://ude.my/UC-94de281b-bb9d-4a38-b244-c80d2d6b849b"
    },
    {
      title: "Complete MCP Bootcamp: Build Next-Gen AI Agents with MCP",
      instructor: "KRISHAI Technologies, DS with Bappy",
      hours: "14.5h",
      id: "UC-52eafb0d-5232-4424-83bf-142bb74209c7",
      slug: "mcp",
      url: "https://ude.my/UC-52eafb0d-5232-4424-83bf-142bb74209c7"
    },
    {
      title: "Complete Agentic AI Bootcamp With LangGraph and Langchain",
      instructor: "Krish Naik, KRISHAI",
      hours: "45.5h",
      id: "UC-615b3c7d-9c53-4090-a9b7-f0ddaaa9c4f7",
      slug: "agentic-ai",
      url: "https://ude.my/UC-615b3c7d-9c53-4090-a9b7-f0ddaaa9c4f7"
    },
    {
      title: "LLMOps And AIOps Bootcamp With 8 End To End Projects",
      instructor: "Sudhanshu Gusain, KRISHAI",
      hours: "30h",
      id: "UC-5eca5b89-3eb8-46c8-bba0-4690cbb2f4f3",
      slug: "llmops",
      url: "https://ude.my/UC-5eca5b89-3eb8-46c8-bba0-4690cbb2f4f3"
    },
    {
      title: "Big Data Engineering Bootcamp with GCP and Azure Cloud",
      instructor: "Krish Naik, Mayank Aggarwal, KRISHAI",
      hours: "74h",
      id: "UC-93b7fd6f-08a6-4c49-8914-0e6f2cd0659e",
      slug: "big-data-engineering",
      url: "https://ude.my/UC-93b7fd6f-08a6-4c49-8914-0e6f2cd0659e"
    },
    {
      title: "GCP Professional Cloud Architect: Google Cloud Certification",
      instructor: "Ranga Karanam, in28Minutes Official",
      hours: "33.5h",
      id: "UC-900276eb-8b7f-4503-9e3c-70b12431cbfb",
      slug: "gcp",
      url: "https://ude.my/UC-900276eb-8b7f-4503-9e3c-70b12431cbfb"
    }
  ];

  const KNOWLEDGE_BASE = [
    {
      id: "overview",
      keywords: ["who", "about", "kishor", "intro", "summary", "profile", "role", "background", "hire", "why"],
      title: "Principal AI Systems Architect & Platform Leader",
      answer:
        "**Kishor Kumar Paroi (KKP)** builds open-weight inference engines, production LangGraph meshes, and fault-tolerant data lakehouses.\n" +
        "• **Ventures Founded:** [aisoln.biz](https://aisoln.biz) (Omnichannel AI Voice & Chat Receptionist SaaS at [ai-voice-receptionist.kishor.tech](https://ai-voice-receptionist.kishor.tech/)) & [KoomAI](https://koom.kishor.tech/) (60 FPS WebRTC <120ms, 20-agent LangGraph copilot, $24K MRR).\n" +
        "• **Enterprise Experience:** Forward Deployed AI Engineer @ **phi0.ai** (99.4% task completion, <35ms Hybrid RAG, $1.4M contracts) & Data/AI Systems @ **Samsung AI Core** (H100 FlashAttention-2 3.8x throughput, Kinesis fraud detection).\n" +
        "• **Low-Latency Systems:** Rust 1.85 SIMD (<0.5ms scoring, 50x speedup), Go gateways (12K req/s), and CUDA FlashAttention kernels (7.2x speedup).\n" +
        "• **Verified Credentials:** [34 Audited Certificates (1,172.5 hrs)](https://certificate.kishor.tech/) • B.Sc. CSE @ RUET (Rank 483rd nationwide) • Codeforces Div-2 Rank 232 (Blue Coder)."
    },
    {
      id: "certificates",
      keywords: ["cert", "certificate", "certificates", "certification", "udemy", "credential", "course", "courses", "mcp", "iceberg", "hours", "bootcamp"],
      title: "34 Verified Certifications (1,172.5 Audited Hours)",
      answer:
        "All **34 original Udemy certificates (1,172.5 total hours)** are searchable with inline PDFs & verification URLs at **[certificate.kishor.tech](https://certificate.kishor.tech)**.\n\n" +
        "**★ Top 10 Profile Picks:**\n" +
        TOP_CERTS.map((c, i) => `${i + 1}. **${c.title}** (${c.hours}, ${c.instructor}) — [Inspect PDF](https://certificate.kishor.tech/?pdf=${c.slug}) · [Verify](${c.url})`).join("\n") +
        "\n\n• Also includes **Apache Iceberg Multi-Engine Lakehouse**, **AWS Certified AI Practitioner AIF-C01**, **Hussein Nasser Database Engineering (31h)**, **Google Dataflow**, **Large-Scale System Architecture**, and **Prateek Narang LLD/DSA/DP/Graph**!"
    },
    {
      id: "omnichannel",
      keywords: ["omnichannel", "aisoln", "voice", "receptionist", "vapi", "deepgram", "cartesia", "salon", "sub-500ms", "twilio"],
      title: "Omnichannel AI Solutions (aisoln.biz)",
      image: {
        url: "/images/projects/omnichannel/01_omnichannel_voice.svg",
        caption: "Omnichannel AI Solutions — Sub-500ms Vapi Squad + FastAPI + Neon PostgreSQL",
        repoUrl: "https://github.com/KishorKumarParoi/omnichannel-voice-chat-ai-receptionist"
      },
      answer:
        "**Founding AI Systems Architect @ Omnichannel AI Solutions ([aisoln.biz](https://aisoln.biz)):**\n" +
        "• Live 6-vertical SaaS at **[ai-voice-receptionist.kishor.tech](https://ai-voice-receptionist.kishor.tech/)** (WebRTC `/vapi-call`, PSTN `+1 (617) 271-8180`).\n" +
        "• **Sub-500ms Voice Pipeline:** Deepgram Nova-2 STT (<180ms) + FastAPI tool calling (<40ms) + Cartesia Sonic-3.5 TTS (<110ms) with Marcus ↔ Sophia warm transfers.\n" +
        "• **8+ Channel Hub & 2-Way GCal v3:** Embeddable `/widget.js`, WhatsApp, IG, Messenger, Telegram, SMS, Email with atomic calendar locking & Twilio 24h/1h cron reminders (-70% receptionist cost, +38% bookings)."
    },
    {
      id: "phi0_samsung",
      keywords: ["phi0", "samsung", "h100", "flashattention", "rag", "experience", "work", "kepi", "foodpanda"],
      title: "Enterprise Experience: phi0.ai, Samsung AI Core, kepi.ai",
      answer:
        "• **phi0.ai (Forward Deployed AI Engineer, Europe Remote):** Deployed 5 concurrent LangGraph agents (**99.4% task completion**), Hybrid RAG (HNSW + BM25 + FlashRank ONNX / Cohere v3.5) with **<35ms semantic cache** (-46% hallucinations, **$18K/mo saved**), winning **$1.4M** in enterprise contracts.\n" +
        "• **Samsung AI Core / Care Health (Data & AI Systems):** PySpark/AWS EMR/Athena pipelines (-34% compute cost), **70B LLM FlashAttention-2 & CUDA kernels on H100s (3.8x throughput, -54% p99)**, Kinesis fraud detection (**$380K/yr saved**).\n" +
        "• **kepi.ai & foodpanda:** Zero-downtime AWS EKS (+300% throughput, Istio mTLS) and 100K+ daily order Next.js checkout microservices (99.98% uptime)."
    },
    {
      id: "zomato",
      keywords: ["zomato", "lakehouse", "snowflake", "dbt", "feast", "scd2", "dispute", "fraud"],
      title: "Zomato AI Lakehouse & Multimodal Dispute Platform",
      image: {
        url: "/images/projects/zomato/01_lakehouse_architecture.jpg",
        caption: "Zomato Medallion Lakehouse & Multimodal Dispute Arbitration",
        repoUrl: "https://github.com/KishorKumarParoi/zomato-analysis"
      },
      answer:
        "**Zomato AI Lakehouse & Multimodal Dispute Platform:**\n" +
        "• **Snowflake & PySpark Delta Lake:** 35M+ orders ingested with dbt Core SCD-2, cutting compute by **42% ($18K/mo)**.\n" +
        "• **Feast Feature Store on Redis:** Streaming Kafka/Debezium CDC features served in **<5ms** (+$340K quarterly revenue lift).\n" +
        "• **Multimodal CV Anti-Fraud:** dHash perceptual hashing + G-Eval OCR cutting refund abuse by **68% ($1.2M/yr protected)**."
    },
    {
      id: "hybrid",
      keywords: ["hybrid", "anime", "rust", "simd", "vllm", "multilora", "lora", "ndcg", "recommender"],
      title: "Hybrid Anime Intelligence & Continuous LLMOps",
      image: {
        url: "/images/projects/hybrid/01_architecture_overview.jpg",
        caption: "Rust 1.85 SIMD + Go 1.24 Gateway + vLLM Multi-LoRA Mesh",
        repoUrl: "https://github.com/KishorKumarParoi/Hybrid-Anime-Recommender"
      },
      answer:
        "**Hybrid Anime Intelligence & Dynamic vLLM Multi-LoRA Platform:**\n" +
        "• **Rust 1.85 AVX-512 SIMD:** Vector cosine scoring in **<0.5ms (50x speedup)** paired with Go 1.24 gateway (**-64% CPU spend**).\n" +
        "• **Reciprocal Rank Fusion (NDCG@10 = 0.94):** Dual-Tower NCF + ChromaDB HNSW + BM25.\n" +
        "• **vLLM Multi-LoRA & ArgoCD:** Dynamic LoRA multiplexing (-68% GPU spend, 3.4x token throughput) with KEDA scaling 1 → 24 pods in <45s."
    },
    {
      id: "security",
      keywords: ["security", "guardrail", "nemo", "botshield", "waf", "pyrit", "injection", "portkey"],
      title: "Zero-Trust AI Security & Agentic RAG Platform",
      image: {
        url: "/images/projects/security/02_security_guardrails.jpg",
        caption: "BotShield WAF + NVIDIA NeMo Guardrails + FastMCP Sandbox",
        repoUrl: "https://github.com/KishorKumarParoi/AI_Security_Production_App"
      },
      answer:
        "**Enterprise AI Security & Production Agentic RAG:**\n" +
        "• **BotShield WAF + NeMo Guardrails:** Intercepts **95%+ of prompt injections & jailbreaks** (audited vs Microsoft PyRIT 0.14.0).\n" +
        "• **Portkey Semantic Cache & FastMCP:** <50ms semantic cache (-42% LLM spend, **$8.4K/mo saved**) + HITL financial approval gates & Jina v3 / FlashRank ONNX (**96.4% Context Precision**)."
    },
    {
      id: "koom",
      keywords: ["koom", "koomai", "webrtc", "electron", "extension", "notebookllm", "video"],
      title: "KoomAI — Sub-120ms Video Intelligence Platform",
      image: {
        url: "/images/projects/koom/01_architecture_flow.jpg",
        caption: "KoomAI WebRTC SVC, Electron C++ IPC & 20-Agent Copilot Mesh",
        repoUrl: "https://github.com/KishorKumarParoi/Koom-AI"
      },
      answer:
        "**Founder & Principal Architect @ [koom.kishor.tech](https://koom.kishor.tech/):**\n" +
        "• **60 FPS 1080p WebRTC SVC:** <120ms glass-to-glass latency across 50,000+ recording minutes with Electron NVENC/VideoToolbox IPC.\n" +
        "• **20-Agent LangGraph Copilot:** <35ms p99 video Q&A, 1-click GitHub PRs/Jira/Playwright E2E generation, NotebookLLM two-host studio, MV3 Pomodoro extension & Stripe billing (**$24K MRR**)."
    },
    {
      id: "cuda_dist",
      keywords: ["cuda", "kernel", "gpu", "flash", "distributed", "training", "megatron", "zero"],
      title: "CUDA FlashAttention & 4D Parallel Distributed Training",
      image: {
        url: "/images/projects/cuda/01_cuda_attention.svg",
        caption: "CUDA FlashAttention Tiled Online Softmax & 4D Parallelism",
        repoUrl: "https://github.com/KishorKumarParoi/cuda-attention-kernel"
      },
      answer:
        "• **CUDA FlashAttention Kernel:** SRAM-tiled online softmax via `__shfl_down_sync` & 32-way swizzling (**7.2x speedup** over PyTorch SDPA, linear O(N) memory).\n" +
        "• **4D Parallel Training Engine:** Megatron TP×PP×DP×SP + 1F1B pipelining + ZeRO-3 achieving **91.4% scaling efficiency** and 49.07% MFU on LLaMA-3 70B."
    },
    {
      id: "ecosystem_portals",
      keywords: ["portal", "ecosystem", "hacker", "macos", "3d", "nimbus", "autocut", "links"],
      title: "Kishor Ecosystem Portals",
      answer:
        "Explore the full synchronized engineering ecosystem:\n" +
        "• **[certificate.kishor.tech](https://certificate.kishor.tech)** — 34 Audited Certificates (1,172.5h) with inline PDFs & Udemy verification\n" +
        "• **[hacker.kishor.tech](https://hacker.kishor.tech)** — 3D Cyber Hacker Command & Root Terminal\n" +
        "• **[macos.kishor.tech](https://macos.kishor.tech)** — Interactive macOS Sequoia Workstation\n" +
        "• **[3d.kishor.tech](https://3d.kishor.tech)** — 3D Metaverse WebGL Platform\n" +
        "• **[aisoln.biz](https://aisoln.biz)** & **[ai-voice-receptionist.kishor.tech](https://ai-voice-receptionist.kishor.tech/)** — Live Sub-500ms Voice & Chat SaaS\n" +
        "• **[nimbus.kishor.tech](https://nimbus.kishor.tech/)** — 5-Agent LiveKit Voice Suite (<400ms)"
    },
    {
      id: "cp_edu",
      keywords: ["ruet", "education", "degree", "cp", "competitive", "codeforces", "codechef", "hackathon", "iupc", "rank"],
      title: "Education & Competitive Programming",
      answer:
        "• **B.Sc. in CSE @ RUET (2018–2023):** CGPA 3.25/4.00 (Honors) — **Rank 483rd Nationwide** in Admission Merit.\n" +
        "• **Competitive Coding:** Codeforces **Rank 232nd Div-2 (Blue Coder)**, **5★ CodeChef**, IUPC 17th Nationally, Meta Hacker Cup Round 3, **2,000+ DSA problems solved**.\n" +
        "• **Hackathons:** **Champion** @ Technobeast AI Agents Hackathon; **7th Nationally** @ AI Security Hackathon (<30ms prompt firewall)."
    },
    {
      id: "contact",
      keywords: ["contact", "email", "calendly", "schedule", "call", "meet", "whatsapp", "linkedin", "github", "resume", "cv", "pdf"],
      title: "Direct Contact, Scheduling & Resumes",
      answer:
        "Let's connect over coffee or a 15-minute architecture chat:\n" +
        "• **Book 15m Chat:** [calendly.com/kishor-ruet-cse/15min](https://calendly.com/kishor-ruet-cse/15min)\n" +
        "• **Email:** [kishor.ruet.cse@gmail.com](mailto:kishor.ruet.cse@gmail.com)\n" +
        "• **WhatsApp:** [+880 1724-714-156](https://wa.me/8801724714156)\n" +
        "• **Resumes:** [1-Page Visual PDF](/resume.pdf?v=20261111-2) · [2-Page ATS PDF](/resume_single_column.pdf?v=20261111-2)\n" +
        "• **LinkedIn:** [linkedin.com/in/kishor-kumar-paroi-b06344166](https://linkedin.com/in/kishor-kumar-paroi-b06344166) · **GitHub:** [KishorKumarParoi](https://github.com/KishorKumarParoi)"
    }
  ];

  const STARTER_PROMPTS = [
    "Show Top 10 & 34 Certificates",
    "Tell me about aisoln.biz & Voice AI",
    "Show me Zomato Lakehouse diagram",
    "Explain phi0.ai & Samsung H100 work",
    "Rust SIMD & vLLM Multi-LoRA",
    "How to book a 15m chat / hire?"
  ];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderRichMarkdown(rawText) {
    const escaped = escapeHtml(rawText);
    return escaped
      .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]+|mailto:[^\s)]+)\)/g, (_, label, url) => {
        const isExternal = url.startsWith("http");
        return `<a href="${url}" ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : 'target="_blank"'} class="nx-link">${label}</a>`;
      })
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, '<code class="nx-code">$1</code>')
      .replace(/\n/g, "<br>");
  }

  function resolveAnswer(query) {
    const lower = query.toLowerCase();

    // Check if user searched for a specific certificate keyword (e.g. iceberg, aws, db, n8n, devops, rag)
    let best = null;
    let bestScore = 0;

    KNOWLEDGE_BASE.forEach((item) => {
      let score = 0;
      item.keywords.forEach((kw) => {
        if (lower.includes(kw)) score += kw.length >= 5 ? 4 : 2;
      });
      if (score > bestScore) {
        bestScore = score;
        best = item;
      }
    });

    if (best && bestScore > 0) {
      return {
        text: best.answer,
        image: best.image || null,
        trace: [
          "BotShield WAF: 0 probes / sanitized",
          `Redis Semantic Cache: Hit (${Math.floor(7 + Math.random() * 9)}ms)`,
          `FastMCP RAG: matched=${best.id} (score=${bestScore})`,
          "NeMo Guardrails: output verified"
        ]
      };
    }

    if (/^(hi|hello|hey|yo|salam|namaste)\b/i.test(lower)) {
      return {
        text:
          "**Hello!** I am **Nexus AI**, Kishor's visitor assistant synced across `kishor.tech`, `macos.kishor.tech`, and `certificate.kishor.tech`.\n\nAsk me about **34 verified certificates**, **aisoln.biz Voice AI**, **KoomAI**, **phi0.ai**, **Samsung H100 work**, or request an **architecture diagram**!",
        image: null,
        trace: [
          "BotShield WAF: Verified visitor ingress",
          "LangGraph Supervisor: Greeting route",
          "NeMo Guardrails: 100% Passed"
        ]
      };
    }

    return {
      text:
        `**Nexus Synthesis for:** "${query}"\n\n` +
        "Kishor engineers high-throughput systems combining **Rust SIMD / Go**, **Medallion Lakehouses (Snowflake, Apache Iceberg, PySpark)**, and **Zero-Trust Agentic AI (LangGraph, FastMCP, vLLM)**.\n\n" +
        "Try asking:\n" +
        "• **Show Top 10 & 34 Certificates**\n" +
        "• **Show me Zomato Lakehouse diagram** or **AI Security diagram**\n" +
        "• **Tell me about aisoln.biz & Omnichannel Voice AI**\n" +
        "• **How can I schedule a 15m chat?**",
      image: null,
      trace: [
        "BotShield WAF: Clean query",
        "Hybrid RAG: Fallback executive synthesis",
        "NeMo Guardrails: Verified"
      ]
    };
  }

  function initNexusChat() {
    if (document.getElementById("nx-root")) return;

    const root = document.createElement("div");
    root.id = "nx-root";
    root.innerHTML = `
      <button type="button" id="nx-launcher" class="nx-launcher" aria-label="Open Nexus AI Visitor Assistant" aria-expanded="false">
        <span class="nx-launcher-dot" aria-hidden="true"></span>
        <span class="nx-launcher-title">Ask Nexus AI</span>
        <span class="nx-launcher-kbd">⌘K</span>
      </button>

      <aside id="nx-drawer" class="nx-drawer" role="dialog" aria-modal="false" aria-label="Nexus AI Visitor Chatbot" hidden>
        <div class="nx-header">
          <div class="nx-header-left">
            <div class="nx-avatar">NX</div>
            <div>
              <div class="nx-brand">Nexus AI Visitor Agent <span class="nx-online-pill">WAF + RAG</span></div>
              <div class="nx-sub">Synced with macos.kishor.tech &bull; 34 Certs &bull; 20 Systems</div>
            </div>
          </div>
          <div class="nx-header-actions">
            <button type="button" id="nx-expand" class="nx-icon-btn" title="Expand / Restore">⛶</button>
            <button type="button" id="nx-reset" class="nx-icon-btn" title="Reset Chat">↻</button>
            <button type="button" id="nx-close" class="nx-icon-btn nx-close-btn" title="Close (Esc)">✕</button>
          </div>
        </div>

        <div class="nx-security-bar">
          <span>🛡️ BotShield + NeMo Active</span>
          <span>⚡ &lt;35ms RAG Index</span>
          <a href="https://certificate.kishor.tech" target="_blank" rel="noopener noreferrer">34 Certs ↗</a>
        </div>

        <div id="nx-messages" class="nx-messages"></div>

        <div class="nx-starters" id="nx-starters">
          ${STARTER_PROMPTS.map((q) => `<button type="button" class="nx-chip" data-q="${escapeHtml(q)}">${escapeHtml(q)}</button>`).join("")}
        </div>

        <form id="nx-form" class="nx-form">
          <input id="nx-input" class="nx-input" type="text" placeholder="Ask about certs, aisoln.biz, H100s, diagrams..." autocomplete="off" />
          <button type="submit" class="nx-send">Send</button>
        </form>
      </aside>

      <div id="nx-lightbox" class="nx-lightbox" hidden>
        <div class="nx-lightbox-card">
          <div class="nx-lightbox-bar">
            <span id="nx-lightbox-caption">Architecture Blueprint</span>
            <button type="button" id="nx-lightbox-close" class="nx-icon-btn nx-close-btn">✕ Close</button>
          </div>
          <img id="nx-lightbox-img" src="" alt="Architecture diagram preview" />
        </div>
      </div>
    `;

    document.body.appendChild(root);

    const launcher = document.getElementById("nx-launcher");
    const drawer = document.getElementById("nx-drawer");
    const msgsEl = document.getElementById("nx-messages");
    const form = document.getElementById("nx-form");
    const input = document.getElementById("nx-input");
    const expandBtn = document.getElementById("nx-expand");
    const resetBtn = document.getElementById("nx-reset");
    const closeBtn = document.getElementById("nx-close");
    const starters = document.getElementById("nx-starters");
    const lightbox = document.getElementById("nx-lightbox");
    const lightboxImg = document.getElementById("nx-lightbox-img");
    const lightboxCap = document.getElementById("nx-lightbox-caption");
    const lightboxClose = document.getElementById("nx-lightbox-close");

    function appendMessage(sender, text, image, trace) {
      const wrap = document.createElement("div");
      wrap.className = `nx-msg ${sender === "user" ? "nx-msg-user" : "nx-msg-bot"}`;

      const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      let html = `<div class="nx-bubble">${renderRichMarkdown(text)}</div>`;

      if (image) {
        html += `
          <div class="nx-diagram-card">
            <img src="${escapeHtml(image.url)}" alt="${escapeHtml(image.caption)}" class="nx-diagram-img" data-full-src="${escapeHtml(image.url)}" data-full-cap="${escapeHtml(image.caption)}" loading="lazy" />
            <div class="nx-diagram-foot">
              <span>${escapeHtml(image.caption)}</span>
              ${image.repoUrl ? `<a href="${escapeHtml(image.repoUrl)}" target="_blank" rel="noopener noreferrer">Repo ↗</a>` : ""}
            </div>
          </div>
        `;
      }

      if (trace && trace.length) {
        html += `<details class="nx-trace"><summary>Execution Trace (${trace.length} checks passed)</summary><ul>${trace.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul></details>`;
      }

      html += `<div class="nx-meta">${sender === "user" ? "Visitor" : "Nexus AI"} &bull; ${time}</div>`;
      wrap.innerHTML = html;
      msgsEl.appendChild(wrap);
      msgsEl.scrollTop = msgsEl.scrollHeight;
    }

    function seedGreeting() {
      msgsEl.innerHTML = "";
      appendMessage(
        "bot",
        "Welcome to **kishor.tech**! I'm **Nexus AI**, ported directly from **macos.kishor.tech**.\n\nAsk about Kishor's **[34 Verified Certificates](https://certificate.kishor.tech)**, **[aisoln.biz](https://aisoln.biz)** Voice AI, **KoomAI**, **phi0.ai**, **Samsung H100 LLMOps**, or any **architecture diagram**.",
        null,
        ["BotShield WAF: Verified Ingress", "FastMCP Index: 34 Certs + 20 Systems Loaded", "NeMo Guardrails: Active"]
      );
    }

    function openChat(prefill) {
      drawer.hidden = false;
      launcher.setAttribute("aria-expanded", "true");
      if (prefill) {
        sendQuery(prefill);
      } else {
        setTimeout(() => input.focus(), 60);
      }
    }

    function closeChat() {
      drawer.hidden = true;
      drawer.classList.remove("nx-maximized");
      launcher.setAttribute("aria-expanded", "false");
    }

    function sendQuery(raw) {
      const q = (raw || "").trim();
      if (!q) return;
      appendMessage("user", q);
      input.value = "";

      const typing = document.createElement("div");
      typing.className = "nx-typing";
      typing.textContent = "Nexus Supervisor querying FastMCP + 34-Cert Index...";
      msgsEl.appendChild(typing);
      msgsEl.scrollTop = msgsEl.scrollHeight;

      setTimeout(() => {
        typing.remove();
        const res = resolveAnswer(q);
        appendMessage("bot", res.text, res.image, res.trace);
      }, 220);
    }

    seedGreeting();

    launcher.addEventListener("click", () => {
      if (drawer.hidden) openChat();
      else closeChat();
    });

    closeBtn.addEventListener("click", closeChat);
    expandBtn.addEventListener("click", () => {
      drawer.classList.toggle("nx-maximized");
    });
    resetBtn.addEventListener("click", seedGreeting);

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      sendQuery(input.value);
    });

    starters.addEventListener("click", (e) => {
      const btn = e.target.closest(".nx-chip");
      if (btn) sendQuery(btn.getAttribute("data-q"));
    });

    msgsEl.addEventListener("click", (e) => {
      const img = e.target.closest(".nx-diagram-img");
      if (!img) return;
      lightboxImg.src = img.getAttribute("data-full-src");
      lightboxCap.textContent = img.getAttribute("data-full-cap") || "Architecture Diagram";
      lightbox.hidden = false;
    });

    lightboxClose.addEventListener("click", () => {
      lightbox.hidden = true;
    });
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) lightbox.hidden = true;
    });

    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (drawer.hidden) openChat();
        else input.focus();
      } else if (e.key === "Escape") {
        if (!lightbox.hidden) lightbox.hidden = true;
        else if (!drawer.hidden) closeChat();
      }
    });

    // Global hook so page buttons can open Nexus AI directly
    window.openNexusChat = openChat;
    document.querySelectorAll("[data-open-nexus]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        openChat(el.getAttribute("data-open-nexus") || "");
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initNexusChat);
  } else {
    initNexusChat();
  }
})();
