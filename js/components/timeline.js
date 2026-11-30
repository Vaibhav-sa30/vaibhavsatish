/**
 * Timeline Data for Vaibhav Satish Research Portfolio
 * Chronological order: Most recent (2026) to oldest (2021)
 */
const TIMELINE_DATA = [
  {
    year: "2026",
    milestones: [
      {
        id: "ai-safety-canada-2026",
        date: "December 2026",
        title: "AI Controllability and Monitorability Talk",
        organization: "AI Safety Canada Monthly Online Meetup",
        category: "Community & Talks",
        summary: "Scheduled to present “AI Controllability and Monitorability” at the AI Safety Canada Monthly Online Meetup, examining whether internal model reasoning traces provide dependable monitoring signals.",
        details: [
          "Scheduled to present ongoing work on AI Controllability and Monitorability.",
          "Examines whether internal chain-of-thought traces and activation states offer dependable signals for monitoring and steering autonomous AI agent behavior.",
          "Upcoming presentation scheduled for the monthly online community seminar."
        ],
        tags: ["Controllability", "Monitorability", "AI Safety", "Upcoming"],
        link: {
          url: null,
          label: null
        }
      },
      {
        id: "gpt2-from-scratch-nov-2026",
        date: "November 28–30, 2026",
        title: "Learning GPT-2 from First Principles",
        organization: "Independent Study",
        category: "Education",
        summary: "Working through a from-scratch GPT-2 implementation, focusing on why each architectural component exists and how the pieces fit together.",
        details: [
          "Began the GPT-2 from-scratch learning project on November 28.",
          "Using a Colab notebook to work through the implementation and document the learning process.",
          "The project is ongoing."
        ],
        tags: ["GPT-2", "Transformers", "From Scratch", "Ongoing"],
        link: {
          url: "https://colab.research.google.com/drive/1UVVLnQRHTD6CrwYbcE9Gn0DbVbxV576s?usp=sharing",
          label: "Open Colab Notebook"
        }
      },
      {
        id: "python-ai-safety-notebook-nov-2026",
        date: "November 26–27, 2026",
        title: "Building a Python Notebook for AI Safety",
        organization: "Independent Study",
        category: "Education",
        summary: "Built a dedicated Colab notebook for revising Python with programming tasks oriented towards AI Safety work.",
        details: [
          "Moved from general Python revision towards a dedicated notebook organized around programming tasks relevant to AI Safety research.",
          "Created a separate Colab notebook to collect and work through the material."
        ],
        tags: ["Python", "AI Safety", "Colab"],
        link: {
          url: "https://colab.research.google.com/drive/13-x6NtjV9aSAYs4qvJYJ7A9pl4LUCE88?usp=sharing",
          label: "Open Colab Notebook"
        }
      },
      {
        id: "python-revision-marathon-nov-2026",
        date: "November 25, 2026",
        title: "Revisiting Python: Fundamentals to Advanced",
        organization: "Independent Study",
        category: "Education",
        summary: "Started a Python revision marathon using CS50 material as a starting point, working through the material in a Colab notebook.",
        details: [
          "Started revisiting Python fundamentals and more advanced topics before moving further into model implementation and research code.",
          "Created a Colab notebook to work through the material rather than relying on lectures alone."
        ],
        tags: ["Python", "CS50", "Programming"],
        link: {
          url: "https://colab.research.google.com/drive/1qN5DBMh5E6jLDmWtjlqPFHuEqp7xGmdz?usp=sharing",
          label: "Open Colab Notebook"
        }
      },
      {
        id: "specification-gaming-reading-nov-2026",
        date: "November 24, 2026",
        title: "Reading the Foundations: Specification Gaming",
        organization: "Independent AI Safety Study",
        category: "Research",
        summary: "Read foundational AI Safety material, including DeepMind’s article on specification gaming, and reflected on the difficulty of translating human intentions into machine objectives.",
        details: [
          "Read “Specification gaming: the flip side of AI ingenuity” by DeepMind.",
          "Reflected on how difficult faithful communication can be even between humans, given ordinary miscommunication, miscalculation, misjudgment and misunderstanding.",
          "This raises a deeper challenge for systems that must act on objectives specified by people."
        ],
        tags: ["Specification Gaming", "Reward Hacking", "AI Alignment", "Reading"],
        link: {
          url: "https://deepmind.google/blog/specification-gaming-the-flip-side-of-ai-ingenuity/",
          label: "Read DeepMind Article"
        }
      },
      {
        id: "mcculloch-pitts-neuron-2026",
        date: "November 2026",
        title: "Built McCulloch–Pitts Neuron from Scratch",
        organization: "Independent Engineering",
        category: "Engineering",
        summary: "Reconstructed McCulloch and Pitts’s 1943 neuron paper from first principles, translating its assumptions into temporal propositional logic and implementing threshold neurons, excitatory and inhibitory synapses, delayed network updates, logic-gate experiments, and simulations in Python.",
        details: [
          "Worked through the paper’s assumptions and mathematical arguments, distinguishing interpretation from results implemented or tested.",
          "Built computational models to explore neuron firing, synaptic delays, synchronous network updates, and logic-gate behavior."
        ],
        tags: ["McCulloch–Pitts Neuron", "Neural Networks", "Foundations"],
        link: {
          url: "https://github.com/Vaibhav-sa30/mculloh-pitts-neuron-reconstruction",
          label: "View Repository"
        }
      },
      {
        id: "future-of-ai-bluedot-2026",
        date: "November 2026",
        title: "Future of AI Course — BlueDot Impact",
        organization: "BlueDot Impact",
        category: "Education",
        summary: "Completed BlueDot Impact’s Future of AI course.",
        details: [],
        tags: [],
        link: {
          url: "https://bluedot.org/certification?id=recIapMHVIT1LEcuI",
          label: "View Certificate"
        }
      },
      {
        id: "independent-ai-safety-writing-2026",
        date: "October 2026",
        title: "Independent AI Safety Research: CoT Monitorability & Evaluation",
        organization: "Aicademia Research & Independent Publication",
        category: "Writing & Publications",
        summary: "Published a monitorability and controllability field study article examining whether chain-of-thought traces faithfully reveal agent reasoning as capability increases.",
        details: [],
        tags: [],
        link: {
          url: "https://vaibhavsatish.substack.com/p/can-we-still-monitor-what-ai-models?r=rcs93",
          label: "View Writeup"
        }
      },
      {
        id: "brain-understanding-essay-2026",
        date: "August 2026",
        title: "We Know So Much About the Brain. So Why Don't We Understand It?",
        organization: "Independent Writing",
        category: "Writing & Publications",
        summary: "Explored why extensive advances in neuroscience have not yet yielded a complete understanding of the brain.",
        details: [],
        tags: [],
        link: {
          url: "brain-consciousness.html",
          label: "View Article"
        }
      },
      {
        id: "social-blind-spot-essay-2026",
        date: "August 2026",
        title: "The Social Blind Spot: Why AGI Cannot Be Measured Without Social Cognition",
        organization: "Independent Writing",
        category: "Writing & Publications",
        summary: "Examined how social cognition benchmarks expose blind spots in measuring progress toward AGI.",
        details: [],
        tags: [],
        link: {
          url: "social-cognition-agi.html",
          label: "View Article"
        }
      },
      {
        id: "responsible-ai-nptel-2026",
        date: "July – October 2026",
        title: "Responsible and Safe AI Certification — Top 5% Silver Elite",
        organization: "NPTEL & IIT Madras",
        category: "Fellowship & Certifications",
        summary: "Earned NPTEL and IIT Madras’s Responsible and Safe AI Silver Elite certification, scoring 79% and ranking in the top 5% of approximately 14,000 candidates.",
        details: [
          "Completed rigorous NPTEL national certification examination in Responsible and Safe AI.",
          "Achieved final score of 79%, earning the prestigious Silver Certificate distinction.",
          "Ranked within the top 5% percentile nationwide among approximately 14,000 participating students and practitioners.",
          "Demonstrated competency in algorithmic fairness, differential privacy, robust optimization, and interpretability mechanisms."
        ],
        tags: ["NPTEL", "IIT Madras", "Silver Elite", "Top 5%", "Responsible AI"],
        link: {
          url: "https://drive.google.com/file/d/1Nbb8PjC2yhhp1UjwA8QWeMArm5UOd9vx/view?usp=sharing",
          label: "View Certificate"
        }
      },
      {
        id: "cdipr-fellowship-2026",
        date: "July – September 2026",
        title: "AI Tech Law Research Fellowship",
        organization: "Centre for Development of Intellectual Property and Research (CDIPR)",
        category: "Fellowship & Certifications",
        summary: "Completed the AI Tech Law Research Fellowship at the Centre for Development of Intellectual Property and Research (CDIPR), examining AI governance, technology law, and the legal sufficiency of automated compliance attestations.",
        details: [
          "Completed the AI Tech Law Research Fellowship at the Centre for Development of Intellectual Property and Research (CDIPR), examining AI governance, technology law, and the legal sufficiency of automated compliance attestations."
        ],
        tags: ["AI Law", "AI Governance", "Compliance", "CDIPR"],
        links: [
          {
            url: "https://drive.google.com/file/d/1ee-Uvi_DpzwOTxNVplMuciPA6wi34NJ6/view?usp=sharing",
            label: "View Certificate"
          },
          {
            url: "https://docs.google.com/presentation/d/18ed5S3-G7T66WRtclPFI8PVhriPualG0/edit?usp=sharing&ouid=104211545336322804054&rtpof=true&sd=true",
            label: "View Presentation Slides"
          }
        ]
      },
      {
        id: "iit-ropar-internship-2026",
        date: "May – December 2026 (Extended)",
        title: "AI Research Intern & Student Point of Contact",
        organization: "Project Tenali, IIT Ropar",
        category: "Internship & Leadership",
        summary: "As an AI Research Intern and Student Point of Contact for Project Tenali at IIT Ropar, contributed to Vachana reasoning evaluation and coordinated 50–60 interns across cohorts.",
        details: [
          "Contributed to Project Tenali, specifically Vachana (Mathematics Communication Exercises), focusing on structured reasoning evaluation and interactive problem-solving logic.",
          "Served as Student Point of Contact (SPOC) and coordination lead for approximately 50–60 research interns.",
          "Conducted code reviews, mentored incoming interns, led sprint briefings, and streamlined mentor-student communication channels.",
          "Internship tenure was extended to support continuous execution across subsequent cohorts."
        ],
        tags: ["Reasoning Evaluation", "Project Tenali", "IIT Ropar", "Coordination Lead"],
        link: {
          url: null,
          label: null
        }
      },
      {
        id: "machine-unlearning-essay-2026",
        date: "May 2026",
        title: "The Art of Forgetting: Everything Happening in Machine Unlearning Right Now",
        organization: "Independent Writing",
        category: "Writing & Publications",
        summary: "Surveyed machine unlearning research, from privacy and diffusion models to autonomous agents.",
        details: [],
        tags: [],
        link: {
          url: "machine-unlearning.html",
          label: "View Article"
        }
      },
      {
        id: "responsible-mlops-niui-logger-2026",
        date: "April 2026",
        title: "NiuSy Neuro-Symbolic Library & Responsible AI MLOps Suite",
        organization: "Independent Open-Source Engineering",
        category: "Engineering",
        summary: "Built NiuSy, a neuro-symbolic logic library, alongside a Responsible AI MLOps suite and local-first research tools as independent open-source engineering projects.",
        details: [
          "NiuSy Neuro-Symbolic Library: Built a Python library combining neural perception with forward/backward chaining probabilistic logic, generating explainable proof traces for agent reasoning.",
          "Responsible AI MLOps Pipeline: Implemented AIF360 Reweighing and Fairlearn disparity gates to enforce Demographic Parity Difference < 0.05, tracking bias-accuracy Pareto frontiers in MLflow.",
          "Obsidian Research Logger: Created a local-first research pipeline leveraging on-device Gemma 2 to extract structured academic synthesis and cross-domain concept bridges without cloud telemetry.",
          "Agicademia Research Dispatch: Automated serverless curation engine filtering ArXiv and frontier lab publications via a Signal Quality Gate."
        ],
        tags: ["Neurosymbolic AI", "Fairlearn", "AIF360", "MLOps", "Gemma 2", "Local LLM"],
        link: {
          url: "https://github.com/Vaibhav-sa30",
          label: "View GitHub"
        }
      },
      {
        id: "raiflow-governance-2026",
        date: "April 2026",
        title: "RaiFlow: Compliance-as-Code Framework & CI/CD Guardrails",
        organization: "CDIPR & Open-Source Engineering",
        category: "Research",
        summary: "Developed RaiFlow through CDIPR research and open-source engineering, translating EU AI Act and NIST AI RMF requirements into declarative CI/CD verification pipelines.",
        details: [
          "Authored a working paper at CDIPR proposing a Compliance-as-Code framework bridging high-level regulatory statutes and production CI/CD software pipelines.",
          "Translated multi-jurisdictional AI safety mandates (EU AI Act, NIST AI RMF) into declarative YAML validation schemas.",
          "Engineered an automated repository analyzer executing a seven-stage validation pipeline within GitHub Actions.",
          "Integrated localized semantic LLM-as-a-Judge evaluators for automated algorithmic compliance verification.",
          "Built a real-time FastAPI dashboard with Server-Sent Events (SSE) telemetry to visualize compliance manifests across pull requests."
        ],
        tags: ["Compliance-as-Code", "AI Governance", "EU AI Act", "CI/CD Guardrails", "FastAPI"],
        link: {
          url: "research.html",
          label: "View Research Page"
        }
      },
      {
        id: "social-cognition-benchmark-2026",
        date: "March – April 2026",
        title: "Benchmarking Social Cognition in LLMs",
        organization: "DeepMind Kaggle Hackathon: Tracking Progress Towards AGI",
        category: "Research",
        summary: "Built a four-task social cognition benchmark for DeepMind’s Kaggle “Tracking Progress Towards AGI” hackathon, evaluating Theory of Mind, epistemic failures, and reasoning parasitism in frontier models.",
        details: [
          "Developed for the DeepMind Kaggle Hackathon 'Tracking Progress Towards AGI'.",
          "Engineered a benchmark suite across 4 procedural social evaluation tasks measuring Spontaneous Theory of Mind and Cryptographic Theory of Mind.",
          "Built a Neurosymbolic Evaluation bridge utilizing structured Mental State Log traces to isolate genuine intent inference from probabilistic pattern matching.",
          "Identified critical epistemic failures, social manipulation vulnerability, and reasoning parasitism in LLM multi-agent interactions.",
          "Published an accompanying research essay dissecting the social blind spot in current AGI benchmarks."
        ],
        tags: ["Theory of Mind", "Social Cognition", "AGI Benchmarks", "Neurosymbolic"],
        link: {
          url: "social-cognition-agi.html",
          label: "Read Research Essay"
        }
      },
      {
        id: "privacy-xai-iomt-2026",
        date: "February – June 2026",
        title: "Privacy-Preserving XAI in IoMT Wearables",
        organization: "Independent Research",
        category: "Research",
        summary: "Co-authored a privacy-preserving XAI architecture for clinical wearable biosignals, combining localized Gemma 4 oversight with privacy-preserving telemetry.",
        details: [
          "Co-authored working paper investigating explainable AI, telemetry privacy, and safety boundaries in Internet of Medical Things (IoMT) devices.",
          "Architected a privacy-preserving framework integrating on-device Gemma 4 models to generate longitudinal clinical summaries from sensitive continuous telemetry.",
          "Designed an AI Safety evaluation layer utilizing local LLM-as-a-Judge agents to audit clinical constraints, hallucination rates, and semantic drift.",
          "Benchmarked compliance with strict medical confidentiality and real-time inference latency constraints."
        ],
        tags: ["IoMT", "Explainable AI", "Gemma 4", "LLM-as-a-Judge", "Clinical Safety"],
        link: {
          url: "https://www.kaggle.com/code/vaibhavsatish/iomt-data",
          label: "View Kaggle NB"
        }
      },
      {
        id: "algorithmic-moderation-cdipr-2026",
        date: "January – March 2026",
        title: "Auditing Algorithmic Moderation in Digital Platforms",
        organization: "Centre for Development of Intellectual Property and Research (CDIPR)",
        category: "Research",
        summary: "At CDIPR, formulated the “Transparency Gap Thesis” on accountability failures in opaque platform moderation and benchmarked moderation systems through an ablation study.",
        details: [
          "Authored a working paper at CDIPR establishing the 'Transparency Gap Thesis' on opacity and accountability breakdowns in large-scale platform enforcement.",
          "Analyzed trade-offs between predictive throughput maximization and ethical interpretability.",
          "Conducted an extensive ablation study benchmarking black-box classification features, achieving 0.83 Macro-F1.",
          "Formulated architectural specifications for transparent algorithmic fallback protocols under disputed edge cases.",
          "Presented analytical findings and governance recommendations to the academic research community at CDIPR."
        ],
        tags: ["Transparency Gap", "Algorithmic Moderation", "CDIPR", "Ablation Study"],
        link: {
          url: "research.html",
          label: "View Research Page"
        }
      },
      {
        id: "toxicity-classification-2026",
        date: "January – March 2026",
        title: "Online Comment Toxicity Classification & Audit Pipeline",
        organization: "Kaggle Academic Competition & Research",
        category: "Engineering",
        summary: "Built an online comment toxicity classification and audit pipeline for a Kaggle academic competition, analyzing 200,000+ comments with SHAP audits and achieving 0.82 Macro-F1.",
        details: [
          "Constructed an end-to-end NLP classification pipeline processing a large-scale corpus of 200,000+ user comments.",
          "Classified multi-tiered linguistic severity across Neutral, Mild, Offensive, and Toxic categories.",
          "Conducted rigorous feature ablation studies and statistical significance tests across SGD, Ridge, and LinearSVC classifiers.",
          "Attained a peak Macro-F1 score of 0.82 with optimized regularized loss formulations.",
          "Integrated SHAP (SHapley Additive exPlanations) for global and local feature importance audits to detect lexical bias."
        ],
        tags: ["NLP", "SHAP", "Model Auditing", "Macro-F1 0.82", "LinearSVC"],
        link: {
          url: "https://github.com/Vaibhav-sa30",
          label: "GitHub Profile"
        }
      },
      {
        id: "diploma-programming-2026",
        date: "January 2026",
        title: "Diploma in Programming",
        organization: "Indian Institute of Technology Madras",
        category: "Education",
        summary: "Earned the Diploma in Programming.",
        details: [],
        tags: [],
        link: {
          url: "https://drive.google.com/file/d/11xEBuC8MQGLFCY8YopJCAwj0Su85FqTy/view?usp=sharing",
          label: "View Certificate"
        }
      },
      {
        id: "diploma-data-science-2026",
        date: "January 2026",
        title: "Diploma in Data Science",
        organization: "Indian Institute of Technology Madras",
        category: "Education",
        summary: "Earned the Diploma in Data Science.",
        details: [],
        tags: [],
        link: {
          url: "https://drive.google.com/file/d/1DHkksxeMIwxjZTNi-TpbrfpljBsgIoYx/view?usp=sharing",
          label: "View Certificate"
        }
      }
    ]
  },
  {
    year: "2025",
    milestones: [
      {
        id: "advanced-certificate-ml-ds-2025",
        date: "2025",
        title: "Advanced Certificate in Machine Learning and Data Science",
        organization: "Indian Institute of Technology Madras",
        category: "Education",
        summary: "Earned the Advanced Certificate in Machine Learning and Data Science.",
        details: [],
        tags: [],
        link: {
          url: "https://drive.google.com/file/d/1d3gtRuX9-Qy4gesK-e3Jv2PWZRapzRIY/view?usp=sharing",
          label: "View Certificate"
        }
      },
      {
        id: "neuroreset-unlearning-2025",
        date: "August 2025",
        title: "Machine Unlearning: NeuroReset Paper Replication",
        organization: "Independent Research",
        category: "Research",
        summary: "Independently replicated and evaluated the NeuroReset dual-phase LLM unlearning method on OLMo-1B using LoRA, inverse-gradient optimization, and membership inference attacks.",
        details: [
          "Replicated and empirically verified the NeuroReset dual-phase LLM unlearning architecture.",
          "Conducted experiments on OLMo-1B parameter weights using Low-Rank Adaptation (LoRA).",
          "Implemented a Forget-versus-Retain optimization routine balancing targeted degradation against linguistic retention.",
          "Investigated Fisher Information matrix constraints to protect salient general knowledge circuits during inverse-gradient updates.",
          "Evaluated unlearning efficacy via Membership Inference Attacks (MIA) and benchmarked retention against MMLU."
        ],
        tags: ["NeuroReset", "OLMo-1B", "LoRA", "Membership Inference Attack", "MMLU"],
        link: {
          url: "research.html",
          label: "View in Research"
        }
      },
      {
        id: "founded-aicademia-2025",
        date: "2025 – Present",
        title: "Founded Aicademia & Technical Writing Portfolio",
        organization: "Aicademia Research Initiative & Substack",
        category: "Entrepreneurship",
        summary: "Founded Aicademia and its Substack to publish technical AI Safety and alignment essays, reaching an audience of 400,000+ readers.",
        details: [
          "Founded Aicademia with the mandate of bridging formal AI Safety theoretical alignment with concrete engineering implementations.",
          "Began developing open-source governance tools, transparent evaluation harnesses, and public-facing research communication.",
          "Launched Aicademia's technical writing series on Substack focusing on alignment theory, LLM jailbreaks, and scalable oversight.",
          "Authored landmark technical essays including 'That's Not What I Meant! | AI Alignment Problem' and 'Can LLM Jailbreaking Prove Lack of Alignment?'.",
          "Writing portfolio has accumulated an estimated potential reach of over 400,000 readers across technical platforms."
        ],
        tags: ["Aicademia", "AI Safety Venture", "Technical Writing", "Substack", "400k+ Readership"],
        link: {
          url: "writings.html",
          label: "Read Writings"
        }
      },
      {
        id: "operations-optimization-2025",
        date: "2025",
        title: "Operational Optimization in Industrial Supply Chains",
        organization: "Commercial Plywood & Interior Materials Enterprise",
        category: "Engineering",
        summary: "For a commercial plywood and interior materials enterprise, identified 148% overstock in low-demand seasons and modeled a 90% reorder-frequency reduction using Welch’s ANOVA, Games–Howell, and EOQ.",
        details: [
          "Executed comprehensive real-world business analytics on procurement cycles, sales distributions, and credit exposures.",
          "Conducted statistical hypothesis testing using Welch's ANOVA and Games-Howell post-hoc tests to isolate demand seasonality.",
          "Performed autocorrelation analysis revealing severe bullwhip inefficiencies and a 148% overstock condition during seasonal troughs.",
          "Formulated an Economic Order Quantity (EOQ) replenishment schedule projecting a 90% reduction in purchase order transactions.",
          "Identified credit-risk concentration and capital lock-in patterns within informal B2B credit channels."
        ],
        tags: ["Supply Chain", "Welch's ANOVA", "EOQ Modeling", "Applied Statistics"],
        link: {
          url: null,
          label: null
        }
      },
      {
        id: "parking-management-app-2025",
        date: "2025",
        title: "Parking Management System (v1 Monolith → v2 SPA)",
        organization: "Modern Application Development Coursework",
        category: "Engineering",
        summary: "Built a parking management system for modern application development coursework, evolving a Flask/Jinja monolith into a Vue.js single-page app with a REST API and SQLAlchemy persistence.",
        details: [
          "Engineered a full-featured multi-tenant parking reservation management application.",
          "Version 1: Built monolithic architecture using Flask, Jinja2 templating, and server-side session management.",
          "Version 2: Re-architected system into a decoupled service-oriented architecture featuring a Python RESTful backend and a responsive Vue.js SPA frontend.",
          "Implemented complex transactional reservation locking, real-time slot occupancy states, and role-based access control with SQLAlchemy and SQLite."
        ],
        tags: ["Flask", "Vue.js", "REST API", "SQLAlchemy", "Architecture Evolution"],
        link: {
          url: "https://github.com/Vaibhav-sa30",
          label: "View GitHub"
        }
      }
    ]
  },
  {
    year: "2024",
    milestones: [
      {
        id: "acm-summer-school-2024",
        date: "June 2024",
        title: "ACM Summer School on Responsible AI: Machine Unlearning Project Lead",
        organization: "ACM India & IIT Madras",
        category: "Research",
        summary: "Led the ACM India and IIT Madras Summer School responsible AI project, replicating the Incompetent Teacher unlearning method across ResNet and CoAtNet on CIFAR-10.",
        details: [
          "Selected for the competitive ACM Summer School on Responsible AI hosted at IIT Madras, marking the foundational transition into AI Safety.",
          "Appointed Project Lead for the Machine Unlearning team replicating the 'Incompetent Teacher' negative-gradient paradigm.",
          "Synthesized negative gradient learning signals to surgically excise sensitive training subsets while preventing catastrophic collapse.",
          "Benchmarked forgetting kinetics and classification retention across ResNet and CoAtNet hybrid vision transformers using CIFAR-10.",
          "Delivered oral research presentation defending replication findings before faculty and senior research scientists."
        ],
        tags: ["Machine Unlearning", "ACM Summer School", "Incompetent Teacher", "ResNet", "CoAtNet", "CIFAR-10"],
        link: {
          url: "machine-unlearning.html",
          label: "Read Dedicated Essay"
        }
      }
    ]
  },
  {
    year: "2022",
    milestones: [
      {
        id: "foundation-certificate-data-science-programming-2022",
        date: "December 2022",
        title: "Foundation Certificate in Data Science and Programming",
        organization: "Indian Institute of Technology Madras",
        category: "Education",
        summary: "Earned the Foundation Certificate in Data Science and Programming.",
        details: [],
        tags: [],
        link: {
          url: "https://drive.google.com/file/d/1p5AylAU_dQQqIMu4ETr_uD6AXYYX7cYu/view?usp=sharing",
          label: "View Certificate"
        }
      },
      {
        id: "iit-madras-ds-2022",
        date: "2022 – Present",
        title: "BS in Data Science and Applications",
        organization: "Indian Institute of Technology Madras",
        category: "Education",
        summary: "Pursuing a BS in Data Science and Applications at IIT Madras, with training in modern computation, algorithmic mathematics, machine learning theory, and data architecture.",
        details: [
          "Commenced rigorous undergraduate degree in Data Science and Applications at IIT Madras.",
          "Completed advanced coursework spanning Linear Algebra, Probability, Machine Learning Foundations, Deep Learning, Database Systems, and Application Development.",
          "Applied statistical principles to empirical model benchmarking, safety evaluations, and software design across multiple academic terms."
        ],
        tags: ["IIT Madras", "Data Science", "Machine Learning", "Mathematics", "Ongoing"],
        link: {
          url: null,
          label: null
        }
      }
    ]
  },
  {
    year: "2021",
    milestones: [
      {
        id: "amu-bsc-stats-2021",
        date: "2021 – 2023",
        title: "BSc Statistics (Honours) — Quantitative Foundations",
        organization: "Aligarh Muslim University",
        category: "Education",
        summary: "Earned a BSc in Statistics (Honours) from Aligarh Muslim University, building a foundation in mathematical analysis, probability, statistical inference, and quantitative methods.",
        details: [
          "Enrolled in BSc Statistics (Honours) developing mathematical and quantitative foundations.",
          "Undertook intensive coursework in Real Analysis, Differential and Integral Calculus, Probability Theory, Descriptive and Inferential Statistics, and Hypothesis Testing.",
          "Formed the theoretical and probabilistic bedrock underpinning later research in mechanistic interpretability and probabilistic reasoning."
        ],
        tags: ["Statistics Honours", "Probability Theory", "Calculus", "Quantitative Foundations"],
        link: {
          url: null,
          label: null
        }
      }
    ]
  }
];

const TIMELINE_FILTERS = {
  research: ["Research", "Writing & Publications"],
  engineering: ["Engineering", "Entrepreneurship"],
  education: ["Education", "Fellowship & Certifications"],
  other: ["Internship & Leadership", "Community & Talks"]
};

// Helper to render timeline component dynamically into DOM
function initJourneyTimeline() {
  const container = document.getElementById("journey-timeline-container");
  if (!container) return;

  let html = `
    <div class="timeline-wrapper">
      <div class="timeline-intro-block">
        <h2 class="timeline-section-title">Research Timeline</h2>
        
        <!-- Consolidated timeline filters -->
        <div class="timeline-controls" role="toolbar" aria-label="Timeline filters">
          <div class="timeline-filters" id="timeline-filters">
            <button type="button" class="filter-chip active" data-filter="all" aria-pressed="true">All</button>
            <button type="button" class="filter-chip" data-filter="research" aria-pressed="false">Research</button>
            <button type="button" class="filter-chip" data-filter="engineering" aria-pressed="false">Engineering</button>
            <button type="button" class="filter-chip" data-filter="education" aria-pressed="false">Education</button>
            <button type="button" class="filter-chip" data-filter="other" aria-pressed="false">Other</button>
          </div>
        </div>
      </div>

      <!-- Vertical Timeline Track -->
      <div class="timeline-track" id="timeline-track">
  `;

  TIMELINE_DATA.forEach((yearGroup) => {
    const isProminentYear = yearGroup.year === "2026";
    html += `
      <section class="timeline-year-group ${isProminentYear ? 'prominent-year' : ''}" data-year="${yearGroup.year}" aria-label="Year ${yearGroup.year}">
        <div class="year-marker-wrapper">
          <div class="year-marker" aria-hidden="true">
            <span class="year-num">${yearGroup.year}</span>
          </div>
        </div>
        
        <div class="year-milestones">
    `;

    yearGroup.milestones.forEach((item) => {
      const hasDetails = item.details && item.details.length > 0;
      const summaryLinks = [item.link, ...(Array.isArray(item.links) ? item.links : [])]
        .filter((link) => link && link.url)
        .map((link) => `<a href="${link.url}" class="milestone-inline-link" ${link.url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}>${link.label} ↗</a>`)
        .join(' <span aria-hidden="true">·</span> ');
      html += `
        <article class="milestone-card" 
                 data-category="${item.category}" 
                 role="group"
                 tabindex="${hasDetails ? '0' : '-1'}"
                 ${hasDetails ? `aria-expanded="false" aria-controls="details-${item.id}" aria-label="Expand milestone from ${item.date}"` : ''}
                 id="${item.id}">
          <div class="milestone-spine-node" aria-hidden="true">
            <span class="node-dot"></span>
          </div>
          
          <div class="milestone-card-inner">
            <time class="milestone-date">${item.date}</time>
            <p class="milestone-summary">${item.summary}${summaryLinks ? ` <span aria-hidden="true">·</span> ${summaryLinks}` : ''}</p>

            ${hasDetails ? `
              <div class="milestone-expandable" id="details-${item.id}" hidden>
                <div class="milestone-details-inner">
                  <ul class="milestone-details-list">
                    ${item.details.map(d => `<li>${d}</li>`).join('')}
                  </ul>
                </div>
              </div>
            ` : ''}

          </div>
        </article>
      `;
    });

    html += `
        </div>
      </section>
    `;
  });

  html += `
      </div> <!-- /timeline-track -->
    </div> <!-- /timeline-wrapper -->
  `;

  container.innerHTML = html;
  bindTimelineInteractions();
}

function bindTimelineInteractions() {
  const cards = document.querySelectorAll(".milestone-card");
  const setCardExpanded = (card, expanded) => {
    const target = document.getElementById(card.getAttribute("aria-controls"));
    if (!target) return;
    target.hidden = !expanded;
    card.setAttribute("aria-expanded", expanded.toString());
    card.setAttribute("aria-label", `${expanded ? "Collapse" : "Expand"} milestone from ${card.querySelector(".milestone-date").textContent}`);
    card.classList.toggle("expanded", expanded);
  };

  // Clicking the card toggles its extra information; inline links still navigate normally.
  cards.forEach((card) => {
    if (!card.hasAttribute("aria-controls")) return;
    card.addEventListener("click", (event) => {
      if (event.target.closest("a, button, input, select, textarea")) return;
      setCardExpanded(card, card.getAttribute("aria-expanded") !== "true");
    });
    card.addEventListener("keydown", (event) => {
      if (event.target !== card || (event.key !== "Enter" && event.key !== " ")) return;
      event.preventDefault();
      setCardExpanded(card, card.getAttribute("aria-expanded") !== "true");
    });
  });

  // Consolidated category filters
  const filterChips = document.querySelectorAll(".filter-chip");
  const yearGroups = document.querySelectorAll(".timeline-year-group");

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const filter = chip.getAttribute("data-filter");
      const categories = TIMELINE_FILTERS[filter];

      filterChips.forEach((c) => {
        c.classList.remove("active");
        c.setAttribute("aria-pressed", "false");
      });
      chip.classList.add("active");
      chip.setAttribute("aria-pressed", "true");

      cards.forEach((card) => {
        const cardCat = card.getAttribute("data-category");
        if (filter === "all" || categories.includes(cardCat)) {
          card.classList.remove("filtered-out");
        } else {
          card.classList.add("filtered-out");
        }
      });

      // Update visibility of year groups if no visible milestones inside
      yearGroups.forEach((yearGroup) => {
        const visibleCards = yearGroup.querySelectorAll(".milestone-card:not(.filtered-out)");
        if (visibleCards.length === 0) {
          yearGroup.classList.add("year-hidden");
        } else {
          yearGroup.classList.remove("year-hidden");
        }
      });
    });
  });

  // 4. Subtle entrance animation observer
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          obs.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.1,
      rootMargin: "0px 0px -40px 0px"
    });

    cards.forEach((card) => {
      observer.observe(card);
    });
  } else {
    cards.forEach((card) => card.classList.add("in-view"));
  }
}

// Auto-run on DOMContentLoaded
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initJourneyTimeline);
} else {
  initJourneyTimeline();
}
