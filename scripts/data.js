/* ==========================================================================
   CodeCraftersIndia — Structured Domain & Catalog Data
   ========================================================================== */

(function (CCI) {
  "use strict";

  CCI.DATA = {
    lanSamples: [
      {
        sampleId: "SMP-26041",
        patientLabel: "CBC 5-Part • OPD Desk 01",
        analyzer: "Hematology 5-Part",
        params: [
          { name: "WBC", val: "12.8", unit: "10^3/uL", ref: "4.0 - 11.0", flag: "HIGH" },
          { name: "RBC", val: "4.62", unit: "10^6/uL", ref: "4.50 - 5.90", flag: "NORMAL" },
          { name: "HGB", val: "10.4", unit: "g/dL", ref: "13.0 - 17.0", flag: "LOW" },
          { name: "PLT", val: "248", unit: "10^3/uL", ref: "150 - 450", flag: "NORMAL" },
          { name: "MCV", val: "76.2", unit: "fL", ref: "80.0 - 100.0", flag: "LOW" }
        ],
        frames: [
          "H|\\^&|||Mindray^BC5000^LAN|||P|1",
          "P|1||SMP-26041||OPD_01",
          "R|1|^^^WBC|12.8|10^3/uL||H||F"
        ]
      },
      {
        sampleId: "SMP-26042",
        patientLabel: "CBC + Platelets • Ward B",
        analyzer: "Hematology 5-Part",
        params: [
          { name: "WBC", val: "6.4", unit: "10^3/uL", ref: "4.0 - 11.0", flag: "NORMAL" },
          { name: "RBC", val: "5.14", unit: "10^6/uL", ref: "4.50 - 5.90", flag: "NORMAL" },
          { name: "HGB", val: "14.6", unit: "g/dL", ref: "13.0 - 17.0", flag: "NORMAL" },
          { name: "PLT", val: "92", unit: "10^3/uL", ref: "150 - 450", flag: "LOW" },
          { name: "MCV", val: "86.5", unit: "fL", ref: "80.0 - 100.0", flag: "NORMAL" }
        ],
        frames: [
          "H|\\^&|||Erba^H360^LAN|||P|1",
          "P|1||SMP-26042||WARD_B",
          "R|4|^^^PLT|92|10^3/uL||L||F"
        ]
      },
      {
        sampleId: "SMP-26043",
        patientLabel: "Pre-Op CBC • Collection Center",
        analyzer: "Biochem + CBC Bridge",
        params: [
          { name: "WBC", val: "7.9", unit: "10^3/uL", ref: "4.0 - 11.0", flag: "NORMAL" },
          { name: "RBC", val: "4.88", unit: "10^6/uL", ref: "4.50 - 5.90", flag: "NORMAL" },
          { name: "HGB", val: "13.8", unit: "g/dL", ref: "13.0 - 17.0", flag: "NORMAL" },
          { name: "PLT", val: "312", unit: "10^3/uL", ref: "150 - 450", flag: "NORMAL" },
          { name: "MCV", val: "88.0", unit: "fL", ref: "80.0 - 100.0", flag: "NORMAL" }
        ],
        frames: [
          "H|\\^&|||Sysmex^XP100^LAN|||P|1",
          "P|1||SMP-26043||COLLECTION",
          "R|2|^^^HGB|13.8|g/dL||N||F"
        ]
      },
      {
        sampleId: "SMP-26044",
        patientLabel: "Fever Profile • ICU Bed 04",
        analyzer: "Hematology 5-Part",
        params: [
          { name: "WBC", val: "16.4", unit: "10^3/uL", ref: "4.0 - 11.0", flag: "HIGH" },
          { name: "RBC", val: "4.31", unit: "10^6/uL", ref: "4.50 - 5.90", flag: "LOW" },
          { name: "HGB", val: "11.9", unit: "g/dL", ref: "13.0 - 17.0", flag: "LOW" },
          { name: "PLT", val: "178", unit: "10^3/uL", ref: "150 - 450", flag: "NORMAL" },
          { name: "MCV", val: "84.1", unit: "fL", ref: "80.0 - 100.0", flag: "NORMAL" }
        ],
        frames: [
          "H|\\^&|||Mindray^BC5000^LAN|||P|1",
          "P|1||SMP-26044||ICU_04",
          "R|1|^^^WBC|16.4|10^3/uL||H||F"
        ]
      }
    ],

    rkModules: {
      lan: {
        code: "Module 01 // ASTM Listener",
        badge: "Zero Manual Typing",
        desc: "Listens directly on your local subnet for analyzer output packets (Mindray, Erba, Sysmex, Horiba compatible protocols) and maps every CBC or biochemistry parameter into the patient sample record automatically.",
        specs: [
          ["Protocol", "ASTM E1381 / E1394 • HL7 over TCP/IP"],
          ["Capture Latency", "< 1 second on machine print/send"],
          ["Internet Needed", "None (100% Local LAN)"]
        ]
      },
      network: {
        code: "Module 02 // Dual Desktop + LAN Web",
        badge: "Multi-Desk Sync",
        desc: "Run the core desktop software on your main lab computer while reception, billing desks, and doctors open live test status from any browser or phone connected to your local Wi-Fi.",
        specs: [
          ["Host Mode", "Main Lab PC (Windows Desktop)"],
          ["Client Access", "Any PC, Tablet, or Phone via Local IP"],
          ["Concurrent Desks", "Reception, Billing, Pathologist & Owner"]
        ]
      },
      reports: {
        code: "Module 03 // Automated Dispatch",
        badge: "1-Click Delivery",
        desc: "Generates clean, letterhead-ready PDF diagnostic reports with highlighted abnormal flags, then sends directly to patients and referring doctors over WhatsApp and Email.",
        specs: [
          ["Flagging", "Automatic High / Low reference alerts"],
          ["Delivery Channels", "1-Click WhatsApp & Email PDF"],
          ["Print Support", "Laser A4, Letterhead & Custom Margins"]
        ]
      }
    },

    secondaryProducts: [
      {
        badge: "Retail & Distribution",
        meta: "Flutter • Android • Offline-First",
        title: "e-Billing & POS Suite",
        lead: "High-speed billing, stock control, and customer credit management built with Flutter for Indian shopkeepers, retail stores, pharmacies, and wholesale distributors.",
        features: [
          "Fast GST-ready invoicing (thermal & A4 print formats)",
          "Real-time inventory tracking with low-stock & expiry alerts",
          "Customer udhaar / ledger tracking with instant balance summaries"
        ],
        primaryAction: {
          label: "Get on Google Play",
          href: "https://play.google.com/store/apps/details?id=com.codecraftersindia.ebilling",
          external: true,
          playIcon: true
        },
        secondaryAction: {
          label: "Request POS Demo",
          href: "#contact",
          preset: "Billing & POS"
        }
      },
      {
        badge: "Bespoke Engineering",
        meta: "Python • Flask / FastAPI • LangGraph",
        title: "Custom AI & Workflow Automation",
        lead: "Tailored AI agents, RAG document intelligence, and full-stack software engineered around your CRM, WhatsApp, and daily operational bottlenecks.",
        features: [
          "CRM-connected AI sales agents & conversational WhatsApp follow-up workflows",
          "Document Intelligence (RAG) using LangChain, LangGraph & Vector DBs for PDF Q&A",
          "Python / Flask / REST APIs, React dashboards, SQL/MySQL migrations & OpenCV vision"
        ],
        secondaryAction: {
          label: "Discuss Custom Build",
          href: "#contact",
          preset: "Custom Desktop/Web App"
        }
      }
    ],

    comparison: {
      old: {
        tag: "Before",
        title: "Old Legacy Software",
        subtitle: "Manual transcription and isolated single-computer workflows.",
        items: [
          ["Manual photo-taking of analyzer screens", "Technicians snap phone photos or print thermal slips just to copy readings."],
          ["Typing 20+ parameters by hand", "Every CBC or biochemistry report consumes minutes of repetitive manual entry."],
          ["High human error risk", "Decimal shifts and swapped patient digits lead to costly re-checks and delays."],
          ["Single-PC lock-in", "Reception and billing staff cannot view or print reports without walking to the lab PC."]
        ]
      },
      modern: {
        tag: "After",
        title: "CodeCraftersIndia Solution",
        subtitle: "Automated ASTM/TCP-IP capture across your entire local lab network.",
        items: [
          ["Direct live LAN capture in seconds", "Results stream straight from the analyzer Ethernet port into RK LabCore automatically."],
          ["Zero transcription errors", "Exact machine values and units land cleanly with automatic abnormal range flags."],
          ["Instant multi-desk browser access on local network", "Approve on the main workstation, print at reception, or verify from the owner's phone on Wi-Fi."],
          ["Works 100% without internet", "Zero broadband outages, zero cloud lag—your lab keeps running through any ISP downtime."]
        ]
      }
    },

    architecturePillars: [
      {
        icon: "server",
        title: "On-Premise Data Ownership",
        desc: "Patient records, GST invoices, and inventory ledgers stay securely on your own computer—never trapped behind recurring cloud renewals."
      },
      {
        icon: "network",
        title: "Zero-Lag LAN Synchronization",
        desc: "Connect reception, sample collection, doctor review, and billing desks across your local router or Wi-Fi at sub-second speed."
      },
      {
        icon: "code",
        title: "Hardware & Legacy Bridges",
        desc: "From ASTM/HL7 lab analyzers and thermal barcode printers to migrating old Excel, Access, or FoxPro records cleanly."
      },
      {
        icon: "message",
        title: "Automated Patient & Client Dispatch",
        desc: "Generate structured PDFs with abnormal reference highlights and send via WhatsApp or Email in a single click."
      }
    ],

    openSourceProjects: [
      {
        badge: "Open Source • Audio / Media Utility",
        icon: "audio",
        title: "Soniq Max",
        desc: "High-clarity desktop audio enhancement and sound control utility engineered for crisp playback, custom EQ tuning, and lightweight system performance.",
        tags: ["Custom EQ Profiles", "Low-Overhead Playback", "Desktop Utility"],
        repoUrl: "https://github.com/Rajkumsr/Soniq-Max",
        releasesUrl: "https://github.com/Rajkumsr/Soniq-Max/releases/tag/v2.5.0",
        releaseLabel: "Download v2.5.0"
      },
      {
        badge: "Open Source • Windows System Utility",
        icon: "cpu",
        title: "WindowsOptimizer",
        desc: "Lightweight Windows performance tuning and cleanup utility designed to declutter background bloat, optimize startup services, and keep lab and office PCs running smoothly.",
        tags: ["Startup Service Control", "Bloat Cleanup", "Lab & Office PC Ready"],
        repoUrl: "https://github.com/Rajkumsr/WindowsOptimizationSoftware",
        releasesUrl: "https://github.com/Rajkumsr/WindowsOptimizationSoftware/releases"
      }
    ],

    processSteps: [
      {
        num: "01",
        tag: "Discovery",
        title: "Live Demo & Workflow Audit",
        desc: "See live machine capture and workflow automation tailored to your exact setup, analyzer models, and billing structure."
      },
      {
        num: "02",
        tag: "Deployment",
        title: "Seamless Migration & Setup",
        desc: "We migrate your old test/billing records cleanly with zero downtime and configure local LAN access across all desks."
      },
      {
        num: "03",
        tag: "Enablement",
        title: "Training & Local Support",
        desc: "Fast onboarding for your staff with direct developer support—remote or on-site across Maharashtra."
      }
    ],

    freelanceServices: [
      {
        variant: "teal",
        category: "Generative AI & Agents",
        title: "AI Sales Agents & WhatsApp Automation",
        desc: "CRM-connected agentic workflows that update lead interest, schedule follow-ups, and power conversational customer communication on WhatsApp.",
        tech: ["LLMs", "LangChain", "LangGraph", "Agentic AI", "Prompt Engineering"]
      },
      {
        variant: "blue",
        category: "Document Intelligence & Backend",
        title: "RAG Systems, Python APIs & SQL Databases",
        desc: "Natural-language business intelligence and PDF Q&A backends built on structured Python REST APIs, relational SQL/MySQL stores, and vector search.",
        tech: ["Python", "Flask", "REST APIs", "RAG", "NLP", "Vector DBs", "SQL / MySQL"]
      },
      {
        variant: "orange",
        category: "Web & Mobile Applications",
        title: "React Web Portals & Flutter Mobile Apps",
        desc: "Responsive web interfaces and offline-first Android billing/POS apps engineered for fast daily counter and clinic operations.",
        tech: ["React", "Flutter", "Offline-First Sync", "Windows / LAN Web"]
      },
      {
        variant: "coral",
        category: "Vision & Engineering Delivery",
        title: "Computer Vision, QA Automation & CI/CD",
        desc: "Real-time object detection and inspection pipelines alongside automated Python data processing, Git workflows, and Linux/Windows/Azure deployment.",
        tech: ["YOLOv5", "OpenCV", "Git", "CI/CD", "Linux / Windows", "Microsoft Azure"]
      }
    ],

    techMarquee: [
      {
        name: "Python",
        svg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2c-3.2 0-3 1.4-3 1.4V6h6v1H7.2S4 6.6 4 10.2c0 3.6 2.8 3.5 2.8 3.5H8.5v-1.8s-.1-2.8 2.8-2.8h4.2s2.5 0 2.5-2.4V4.4S18.4 2 12 2z" fill="#1868D8"/><circle cx="10" cy="4.3" r="0.8" fill="#FFFFFF"/><path d="M12 22c3.2 0 3-1.4 3-1.4V18H9v-1h7.8s3.2.4 3.2-3.2c0-3.6-2.8-3.5-2.8-3.5h-1.7v1.8s.1 2.8-2.8 2.8H8.5s-2.5 0-2.5 2.4v2.3S5.6 22 12 22z" fill="#E88840"/><circle cx="14" cy="19.7" r="0.8" fill="#FFFFFF"/></svg>`
      },
      {
        name: "Flask",
        svg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0F172A" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6"/><path d="M10 3v5.5L5.2 17.4A2 2 0 0 0 7 20h10a2 2 0 0 0 1.8-2.6L14 8.5V3"/><path d="M7.5 14h9" stroke="#28D09E"/></svg>`
      },
      {
        name: "FastAPI",
        svg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="#0B9671"/><path d="M13 6.5L8.2 13h3.6l-.8 4.5 4.8-6.5h-3.6l.8-4.5z" fill="#FFFFFF"/></svg>`
      },
      {
        name: "React",
        svg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="2.1" fill="#1868D8"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#1868D8" stroke-width="1.5"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" stroke="#1868D8" stroke-width="1.5"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" stroke="#1868D8" stroke-width="1.5"/></svg>`
      },
      {
        name: "Flutter",
        svg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14.3 2L4.5 11.8l3 3L20.3 2h-6z" fill="#38BDF8"/><path d="M14.3 11L9 16.3l3 3 2.3-2.3 5-5h-5z" fill="#1868D8"/><path d="M12 19.3l2.3 2.3h5l-5-5-2.3 2.7z" fill="#0F172A"/></svg>`
      },
      {
        name: "LangChain",
        svg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B9671" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a4.5 4.5 0 0 0 6.4.4l2.1-2.1a4.5 4.5 0 0 0-6.4-6.4L10.8 6"/><path d="M14 11a4.5 4.5 0 0 0-6.4-.4l-2.1 2.1a4.5 4.5 0 0 0 6.4 6.4l1.3-1.2" stroke="#1868D8"/></svg>`
      },
      {
        name: "LangGraph",
        svg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0F172A" stroke-width="1.7" aria-hidden="true"><circle cx="6" cy="7" r="2.5" fill="#28D09E" stroke="#0B9671"/><circle cx="18" cy="7" r="2.5" fill="#1868D8" stroke="#1254B5"/><circle cx="12" cy="18" r="2.5" fill="#E88840" stroke="#C75F18"/><path d="M8.3 8.2l3 7.5M15.7 8.2l-3 7.5M8.5 7h7" stroke-linecap="round"/></svg>`
      },
      {
        name: "LLMs & RAG",
        svg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1868D8" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M9 14l2 2 4-4" stroke="#0B9671"/></svg>`
      },
      {
        name: "SQL & MySQL",
        svg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1868D8" stroke-width="1.75" aria-hidden="true"><ellipse cx="12" cy="6" rx="7.5" ry="3" fill="#EDF4FF"/><path d="M4.5 6v12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6"/><path d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" stroke="#E88840"/></svg>`
      },
      {
        name: "Vector DBs",
        svg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B9671" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2.5 20 7 20 17 12 21.5 4 17 4 7" fill="#E8FBF5"/><circle cx="12" cy="12" r="2.3" fill="#1868D8" stroke="none"/><path d="M12 9.7V5M14 13.2l4 2.3M10 13.2l-4 2.3"/></svg>`
      },
      {
        name: "YOLOv5",
        svg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C75F18" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><rect x="8" y="8" width="8" height="8" rx="1.5" fill="#FFF4EC" stroke="#1868D8"/></svg>`
      },
      {
        name: "OpenCV",
        svg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3.5a4 4 0 1 0 3.4 6.1L12 7.5l-1.8 1A2 2 0 1 1 12 5.5v-2z" fill="#F06050"/><path d="M7.5 13a4 4 0 1 0 3.5 6l-1.5-2.6a2 2 0 1 1-1-3.4H7.5z" fill="#28D09E"/><path d="M16.5 13a4 4 0 1 1-3.5 6l1.5-2.6a2 2 0 1 0 1-3.4h1z" fill="#1868D8"/></svg>`
      },
      {
        name: "Git & CI/CD",
        svg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D94638" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="6" r="2.2" fill="#FEF1EF"/><circle cx="18" cy="8" r="2.2" fill="#FEF1EF"/><circle cx="6" cy="18" r="2.2" fill="#FEF1EF"/><path d="M6 8.2v7.6M18 10.2c0 3.2-12 1.8-12 5.6"/></svg>`
      },
      {
        name: "Linux & Windows",
        svg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0F172A" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="15" rx="2" fill="#F1F5F9"/><polyline points="7 10 10 12.5 7 15" stroke="#1868D8"/><line x1="12.5" y1="15" x2="16.5" y2="15" stroke="#0B9671"/></svg>`
      },
      {
        name: "Microsoft Azure",
        svg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13.2 3.5L6.5 18.5h4.2l1.6-3.8h5.3l1.6 3.8h2.8L15.4 3.5h-2.2z" fill="#1868D8"/><path d="M3 18.5h4.6l4.7-10.5L9.8 4.2 3 18.5z" fill="#38BDF8"/></svg>`
      }
    ]
  };
})((window.CCI = window.CCI || {}));
