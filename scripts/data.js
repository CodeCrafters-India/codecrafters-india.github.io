/* ==========================================================================
   CodeCraftersIndia — Structured Domain & Catalog Data
   ========================================================================== */

(function (CCI) {
  "use strict";

  CCI.DATA = {
    lanSamples: [
      {
        sampleId: "SMP-26041",
        patientLabel: "CBC Panel • OPD Desk 01 (Port 5000 HL7)",
        analyzer: "Mindray BC-5000",
        params: [
          { name: "WBC", val: "12.8", unit: "10^3/uL", ref: "4.0 - 11.0", flag: "HIGH" },
          { name: "RBC", val: "4.62", unit: "10^6/uL", ref: "4.50 - 5.90", flag: "NORMAL" },
          { name: "HGB", val: "10.4", unit: "g/dL", ref: "13.0 - 17.0", flag: "LOW" },
          { name: "PLT", val: "248", unit: "10^3/uL", ref: "150 - 450", flag: "NORMAL" },
          { name: "MCV", val: "76.2", unit: "fL", ref: "80.0 - 100.0", flag: "LOW" }
        ],
        frames: [
          "MSH|^~\\&|Mindray|BC5000|RKLabCore|Clinic||ORU^R01|26041|P|2.3.1",
          "PID|1||SMP-26041||OPD_01",
          "OBX|1|NM|WBC||12.8|10^3/uL|4.0-11.0|H|||F"
        ]
      },
      {
        sampleId: "SMP-26042",
        patientLabel: "LFT & Glycemic • Port 5001 ASTM",
        analyzer: "Erba Chem 5X",
        params: [
          { name: "FBS", val: "148", unit: "mg/dL", ref: "70 - 110", flag: "HIGH" },
          { name: "SGPT", val: "62", unit: "U/L", ref: "7 - 56", flag: "HIGH" },
          { name: "SGOT", val: "34", unit: "U/L", ref: "5 - 40", flag: "NORMAL" },
          { name: "BIL-T", val: "0.92", unit: "mg/dL", ref: "0.2 - 1.2", flag: "NORMAL" },
          { name: "CREAT", val: "1.05", unit: "mg/dL", ref: "0.7 - 1.3", flag: "NORMAL" }
        ],
        frames: [
          "H|\\^&|||Erba^Chem5X^ASTM|||P|1",
          "P|1||SMP-26042||BIOCHEM",
          "R|1|^^^FBS|148|mg/dL||H||F"
        ]
      },
      {
        sampleId: "SMP-26043",
        patientLabel: "Pre-Op CBC • Port 5000 HL7",
        analyzer: "Sysmex XN",
        params: [
          { name: "WBC", val: "7.9", unit: "10^3/uL", ref: "4.0 - 11.0", flag: "NORMAL" },
          { name: "RBC", val: "4.88", unit: "10^6/uL", ref: "4.50 - 5.90", flag: "NORMAL" },
          { name: "HGB", val: "13.8", unit: "g/dL", ref: "13.0 - 17.0", flag: "NORMAL" },
          { name: "PLT", val: "312", unit: "10^3/uL", ref: "150 - 450", flag: "NORMAL" },
          { name: "MCV", val: "88.0", unit: "fL", ref: "80.0 - 100.0", flag: "NORMAL" }
        ],
        frames: [
          "MSH|^~\\&|Sysmex|XN|RKLabCore|Lab||ORU^R01|26043|P|2.5",
          "PID|1||SMP-26043||COLLECTION",
          "OBX|3|NM|HGB||13.8|g/dL|13.0-17.0|N|||F"
        ]
      },
      {
        sampleId: "SMP-26044",
        patientLabel: "Lipid & KFT • Port 5001 ASTM",
        analyzer: "Horiba Yumizen",
        params: [
          { name: "CHOL", val: "238", unit: "mg/dL", ref: "< 200", flag: "HIGH" },
          { name: "TRIG", val: "184", unit: "mg/dL", ref: "< 150", flag: "HIGH" },
          { name: "HDL", val: "44", unit: "mg/dL", ref: "> 40", flag: "NORMAL" },
          { name: "UREA", val: "29", unit: "mg/dL", ref: "15 - 45", flag: "NORMAL" },
          { name: "URIC", val: "6.1", unit: "mg/dL", ref: "3.5 - 7.2", flag: "NORMAL" }
        ],
        frames: [
          "H|\\^&|||Horiba^Yumizen^LAN|||P|1",
          "P|1||SMP-26044||LIPID_KFT",
          "R|1|^^^CHOL|238|mg/dL||H||F"
        ]
      }
    ],

    rkModules: {
      lan: {
        code: "Module 01 // Multi-Port TCP Listener",
        badge: "Ports 5000 / 5001 / 9100",
        desc: "Non-blocking asyncio TCP server with auto-ACK across Port 5000 (HL7 v2.x MLLP), Port 5001 (ASTM E1394/E1381), and Port 9100 (Line/CSV/RS-232 serial bridges), plus raw hex & ASCII audit logs.",
        specs: [
          ["Port 5000 (HL7)", "Mindray BC-5000/5150, Sysmex XN, Beckman"],
          ["Port 5001 (ASTM)", "Erba Chem 5X, Horiba Yumizen, Roche Cobas"],
          ["Port 9100 (Text)", "Semi-auto photometers & RS-232 serial bridges"]
        ]
      },
      network: {
        code: "Module 02 // Unassigned Queue & Review",
        badge: "FastAPI + SQLite WAL",
        desc: "Runs on pywebview + SQLite WAL mode for zero-lag local reception, barcode matching, an Unassigned Queue (1-click match if machine sends before registration), and Pathologist review.",
        specs: [
          ["Reference Engine", "Age & sex biological range flags (HIGH/LOW/NORMAL)"],
          ["Built-in Panels", "CBC, Glycemic/HbA1c, KFT/RFT, LFT, Lipid Profile"],
          ["Local LAN Access", "Reception, Pathologist & Owner over local Wi-Fi"]
        ]
      },
      reports: {
        code: "Module 03 // Dual-Mode A4 Print & Dispatch",
        badge: "Standard + Letterhead",
        desc: "Calibrated @media print engine for HP, Canon & Epson A4 printers with Standard mode (clinic masthead, ISO/NABL, dual DMLT+MD signatures, QR code) or 55mm pre-printed Letterhead mode.",
        specs: [
          ["Standard Mode", "Full masthead, bold flags, DMLT/MD sign & QR"],
          ["Letterhead Mode", "Configurable 55mm top/bottom blank margin"],
          ["Digital Dispatch", "Instant PDF + 1-Click WhatsApp & Email"]
        ]
      }
    },

    secondaryProducts: [
      {
        badge: "Retail, Cloth & Wholesale",
        meta: "Flutter • SQLite • EN / मराठी / हिन्दी",
        title: "e-Billing & POS Suite",
        lead: "Offline-first Android counter billing, Bluetooth thermal & PDF invoicing, and stock management app built with Flutter (v1.0.5) for Indian retail, cloth, and wholesale shops.",
        features: [
          "Retail, wholesale & override pricing with Cloth (Mtr), Weight (Kg) & per-bill discount modes",
          "Bluetooth 58/80mm thermal receipts & A4/A5 PDF invoices with GSTIN and UPI QR codes",
          "7-day sales chart, low-stock alerts, editable invoice history & JSON Downloads backup",
          "Multilingual UI (English, Marathi & Hindi) with Cash, UPI, Card & Bank payment tracking"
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
        badge: "v2.5.0 • MIT License • Audio DSP",
        icon: "audio",
        title: "Soniq Max Pro",
        subtitle: "C++17 VST 2.4 (SoniqMaxDSP.dll) + Equalizer APO • 12.65 µs Latency",
        desc: "System-wide Windows 10/11 psychoacoustic audio suite powered by a custom native 64-bit C++17 VST 2.4 DSP engine inside Equalizer APO—eliminating speaker distortion, boosting dialogue clarity, and dynamically adapting profiles via WASAPI.",
        highlights: [
          "10-band parametric EQ (32 Hz – 16 kHz), harmonic bass exciter & 4 ms lookahead brickwall peak limiter",
          "Soniq Sense daemon: WASAPI endpoint detection (65 Hz speaker guard) & IDE-whitelisted auto profiles",
          "Fluent Dark CustomTkinter UI with DWM Mica styling, dual-engine mode, tray & global Win32 hotkeys",
          "Verified with 51 pytest & 25 native C++ automated DSP tests"
        ],
        tags: ["Python 3.10+ & C++17", "Equalizer APO / VST 2.4", "WASAPI + CustomTkinter", "76 Automated Tests"],
        repoUrl: "https://github.com/Rajkumsr/Soniq-Max",
        releasesUrl: "https://github.com/Rajkumsr/Soniq-Max/releases/tag/v2.5.0",
        releaseLabel: "Download v2.5.0"
      },
      {
        badge: "Pro Suite v2.0 • Windows 10/11 Utility",
        icon: "cpu",
        title: "Apex Windows Optimizer",
        subtitle: "Python & Tkinter • Live Registry State & Win32 / DWM APIs",
        desc: "Dark/light theme-adaptive Windows optimization, privacy, and debloating suite featuring an animated live health gauge, registry state detection, multi-user profile deployment, and headless CLI automation.",
        highlights: [
          "Live CPU/RAM telemetry, chassis detection, 1-click Gaming/Battery/Privacy presets & System Restore safety",
          "Real Registry state inspection ([OPTIMIZED] vs [DEFAULT]), bi-directional undo & Ctrl+F 33+ tweak search",
          "App debloater (Copilot/Bing/Widgets), DISM & cache cleaner, WinGet updater & 80%/20% battery guard",
          "Headless CLI flags (--optimize, --gaming, --cleanup, --winget), UAC launcher & system tray mini-mode"
        ],
        tags: ["Python & Tkinter", "Win32 / Registry / DWM", "HAGS & DISM Cleaner", "Headless CLI + Tray"],
        repoUrl: "https://github.com/Rajkumsr/WindowsOptimizationSoftware",
        releasesUrl: "https://github.com/Rajkumsr/WindowsOptimizationSoftware#readme",
        releaseLabel: "Setup & CLI Guide"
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

    customServices: [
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
    ],

    labCompatibility: [
      {
        label: "TCP Listener Ports",
        items: ["Port 5000 (HL7 v2.x MLLP)", "Port 5001 (ASTM E1394/E1381)", "Port 9100 (Line / CSV / RS-232)"]
      },
      {
        label: "Supported Analyzers",
        items: ["Mindray BC-5000 / 5150 & BS", "Erba Chem 5X", "Sysmex XN", "Horiba Yumizen", "Roche Cobas", "Beckman Coulter"]
      },
      {
        label: "Built-in Test Panels",
        items: ["CBC / Hemogram", "Glycemic (FBS, PPBS, HbA1c)", "KFT / RFT", "LFT", "Lipid Profile"]
      },
      {
        label: "Print & Local Engine",
        items: ["A4 Standard + 55mm Letterhead", "HP / Canon / Epson Laser", "Verification QR + Dual Sign", "FastAPI + pywebview + SQLite WAL"]
      }
    ],

    licensingModels: [
      {
        variant: "blue",
        badge: "Pathology & DMLT Labs",
        title: "RK LabCore Clinic Setup",
        subtitle: "One-time installation & local ownership—zero forced monthly SaaS fees.",
        points: [
          "Windows Desktop app (pywebview + FastAPI + SQLite WAL)",
          "Multi-port LAN Monitor (Ports 5000 / 5001 / 9100)",
          "Multi-desk local Wi-Fi browser access + Unassigned Queue",
          "Standard A4 & 55mm Letterhead print engine + QR verification",
          "Optional annual support & legacy record migration"
        ],
        ctaLabel: "Book LabCore Demo",
        ctaHref: "contact.html?preset=Lab%20Software%20%2F%20LAN%20Monitor"
      },
      {
        variant: "orange",
        badge: "Retail, Cloth & Wholesale",
        title: "e-Billing & POS Suite",
        subtitle: "Free up to 200 invoices offline on Android — optional Pro plans via Google Play.",
        points: [
          "Free tier: up to 200 invoices in local SQLite storage",
          "Google Play Pro: ₹49/mo, ₹499/yr, or ₹999 one-time lifetime",
          "58/80mm Bluetooth thermal + A4/A5 PDF & UPI QR invoices",
          "English, Marathi & Hindi UI + automatic JSON backups"
        ],
        ctaLabel: "Get on Google Play",
        ctaHref: "https://play.google.com/store/apps/details?id=com.codecraftersindia.ebilling",
        external: true
      },
      {
        variant: "teal",
        badge: "Custom B2B & AI Solutions",
        title: "Custom AI & App Engineering",
        subtitle: "Fixed-scope or milestone builds engineered directly by our team.",
        points: [
          "CRM-linked AI sales & WhatsApp conversational agents",
          "RAG / LangChain PDF & business intelligence Q&A",
          "React web dashboards, Flutter apps & Flask/FastAPI APIs",
          "Legacy Access / Excel / FoxPro to SQL / MySQL migration"
        ],
        ctaLabel: "Discuss Custom Scope",
        ctaHref: "contact.html?preset=Custom%20Desktop%2FWeb%20App"
      }
    ],

    productFaqs: [
      {
        q: "Which hematology and biochemistry analyzers work with RK LabCore's LAN Monitor?",
        a: "RK LabCore listens across three dedicated TCP ports: Port 5000 for HL7 v2.x (Mindray BC-5000/5150, Sysmex XN, Beckman Coulter), Port 5001 for ASTM E1394/E1381 (Erba Chem 5X, Horiba Yumizen, Roche Cobas, Mindray BS), and Port 9100 for semi-automated photometers or RS-232 serial bridges sending Line/CSV text."
      },
      {
        q: "What happens if the analyzer sends a sample before reception registers the patient?",
        a: "No reading is ever lost. RK LabCore holds incoming unmatched results safely in its Unassigned Queue with raw timestamped logs, allowing staff to link the packet to the patient sample in 1 click once registered."
      },
      {
        q: "Can we print on our existing pre-printed laboratory letterhead paper?",
        a: "Yes. RK LabCore includes both Standard Mode (printing your full lab header, ISO/NABL registration, dual DMLT + MD signatures, and verification QR code on blank A4 paper) and Letterhead Mode (reserving a configurable 55mm top/bottom blank margin for pre-printed stationery) calibrated for HP LaserJet, Canon, and Epson printers."
      },
      {
        q: "Does RK LabCore or e-Billing require an active internet connection?",
        a: "No. Both systems are 100% offline-first. RK LabCore stores patient and test data locally in SQLite WAL mode across your local router or Wi-Fi, while e-Billing stores invoices and stock on your Android device in local SQLite with automatic JSON backups to Downloads—working reliably even during internet outages."
      },
      {
        q: "What printers, languages, and pricing tiers does e-Billing & POS Suite support?",
        a: "e-Billing (com.codecraftersindia.ebilling) supports Bluetooth 58mm/80mm thermal printers and A4/A5 PDF generation with embedded UPI QR codes and GSTIN details. Its interface is localized in English, Marathi, and Hindi, includes a 200-invoice free tier, and offers optional Google Play Pro upgrades (₹49/month, ₹499/year, or ₹999 lifetime)."
      },
      {
        q: "Can you migrate our historical records from older lab or billing software?",
        a: "Yes. Before going live, we audit and cleanly import your existing patient directories, test rates, reference ranges, or product catalogs from older Access, Excel, FoxPro, or SQL databases with zero downtime."
      }
    ]
  };
})((window.CCI = window.CCI || {}));
