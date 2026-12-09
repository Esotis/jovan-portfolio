import type { ProjectDetail } from "./content";

// Data lengkap halaman detail proyek (dimuat hanya oleh halaman /project/[slug]).
export const details: Record<string, ProjectDetail> = {
  "skinsense-ai-based-skin-condition-detection": {
      overview: [
        "Skin disease is among the three most common diseases in Indonesia, according to the sources cited in the project presentation, yet seeing a specialist is held back by cost (a consultation can reach Rp500,000 per visit) and time. Many people end up with risky self-treatment or carry the burden alone.",
        "SkinSense lets users upload a skin photo, receive an early AI classification with an explanation and personalized recommendations, and connect with a community that understands their condition. It was built as the Coding Camp 2026 capstone by two full-stack developers, two data scientists and two AI engineers.",
      ],
      chips: ["Capstone CC26-PSU031", "Healthy Lives & Well-being"],
    apiDocs: {
      title: "API Documentation",
      text: "The full REST API reference for SkinSense: 16 JSON endpoints for authentication, skin detection, AI recommendations and the community forum (posts, comments and votes), with request and response examples.",
      label: "Open API documentation",
      url: "https://esotis.github.io/api-schema-skin-disease-detection/",
      stats: ["16 endpoints", "REST + JSON", "Express + Firebase"],
    },
      highlights: [
        "Led a six-person team and delivered every workstream 100% against the project plan",
        "Fine-tuned EfficientNet reached 86.8% test accuracy across 15 classes, trained on a 48,162-image dataset",
        "Moved image storage from Firebase Storage to Cloudinary for simpler, cost-free uploads",
      ],
      features: [
        "Skin photo upload with AI classification across 15 skin conditions, plus an explanation",
        "Personal detection history",
        "Community forum with tags, search, votes and comments",
        "AI-based personalized recommendations",
        "Streamlit analytics dashboard (disease trends, risk and bias views)",
        "Disclaimer that results are not a substitute for a doctor's diagnosis",
      ],
      challenges: [
        { title: "Prioritizing Under Mentor Guidance", text: "Set development priorities following mentor guidance: model accuracy and deployment stability came before the community forum." },
        { title: "Reaching the 85% Accuracy Target", text: "Early models struggled to recognize patterns, then stayed below 85% on test data. Switching to a fine-tuned EfficientNet (input, EfficientNet, global average pooling, dropout, dense classifier) reached 86.8% accuracy on 7,207 test images." },
        { title: "Preventing Data Leakage", text: "Following mentor guidance, augmentation and resizing were applied to the training subset only, so no test or validation information influenced training." },
        { title: "Simpler, Cost-Free Image Storage", text: "Migrated image storage from Firebase Storage to Cloudinary: setup is quick, the front end uploads through its API endpoint, and the back end needs only a few lines of configuration." },
        { title: "Cross-Functional Team Coordination", text: "Led six people (2 full-stack developers, 2 data scientists, 2 AI engineers) and completed every workstream 100% against the project plan." },
        { title: "Responsible AI Communication", text: "With no dermatologist involved, misclassifying a serious condition such as melanoma was a real risk, so results carry a disclaimer that they are not a substitute for a doctor's diagnosis." },
      ],
      images: [
        { src: "/img/skinsense/detection.webp", alt: "SkinSense detection page with an image upload area", caption: "Detection page: upload a skin photo to get an AI classification" },
        { src: "/img/skinsense/history.webp", alt: "SkinSense detection history page", caption: "History page: every analysis is saved per user" },
        { src: "/img/skinsense/forum.webp", alt: "SkinSense community forum page", caption: "Forum page: community discussions with tags, search, votes and comments" },
        { src: "/img/skinsense/workflow.webp", alt: "Data science workflow diagram", caption: "Data science workflow: 48,162 images, 15 classes, stratified 70/15/15 split" },
        { src: "/img/skinsense/architecture.webp", alt: "Model architecture diagram", caption: "Model architecture: EfficientNet with global average pooling, dropout and a dense classifier" },
        { src: "/img/skinsense/performance.webp", alt: "Classification report and confusion matrix", caption: "Model performance: 86.8% test accuracy on 7,207 images, with per-class report and confusion matrix" },
      ],
      repos: [
        { label: "Web app", url: "https://github.com/Project-SkinSense-Detection/skin-sense-frontend" },
        { label: "Server API", url: "https://github.com/Project-SkinSense-Detection/skin-sense-server-api" },
        { label: "Model API", url: "https://github.com/Project-SkinSense-Detection/skin-disease-api" },
        { label: "Data science", url: "https://github.com/Project-SkinSense-Detection/skin-diseases-data-science" },
      ],
  },
  "multi-agent-chatbot-for-student-services": {
      overview: [
        "Student-service staff at Universitas Stikubank (UNISBANK) kept answering the same questions about academic regulations and KIP Kuliah requirements, one student at a time. This undergraduate thesis project automates that workload with an AI-agent chatbot on Telegram that is available 24/7.",
        "A Main Agent Router identifies a single intent per message and routes it to one specialist workflow, which keeps responses fast and avoids duplicate processing. Regulation answers use retrieval-augmented generation over the official PERAK 2021 handbook and the 2025 KIP Kuliah guide stored as vectors in Supabase, while scholarship and campus-news answers come from live web search and scraping. The system runs on n8n hosted on Sumopod. The work was published as a journal article in Progresif: Jurnal Ilmiah Komputer (Vol. 22 No. 3, 2026).",
      ],
      chips: ["Undergraduate thesis", "Universitas Stikubank"],
    articles: [
      { label: "Journal article", url: "https://ojs.stmik-banjarbaru.ac.id/index.php/progresif/article/view/3952/2039" },
      { label: "DOI", url: "https://doi.org/10.35889/progresif.v22i3.3952" },
    ],
      highlights: [
        "Six n8n workflows live on Telegram: one Main Agent Router, four specialist sub-workflows and a global error handler",
        "Gray Box testing of all six workflows: every main feature worked as designed, except user-facing error notifications (an n8n limitation)",
        "Response time under 1 s (general), 2–3 s (routing), under 10 s (regulation RAG) and over 10 s (news and scholarship)",
        "Published as a journal article in Progresif: Jurnal Ilmiah Komputer, Vol. 22 No. 3 (2026)",
      ],
      features: [
        "Single-intent routing: a Main Agent Router sends each message to one specialist workflow",
        "Answers on academic regulations and KIP Kuliah through RAG, with source citations",
        "Text and voice-note input (voice transcribed with Gemini 2.5 Flash)",
        "Scholarship search with regular and specific query modes and automatic curation",
        "Live campus news and blog summaries scraped from the university website",
        "Global error handler that logs failures to Google Sheets",
      ],
      challenges: [
        { title: "Keeping the Router's Query Intact", text: "The Gemini model in the Main Agent Router sometimes rewrote the query that should reach a sub-workflow untouched. Max Iterations and Execute Once keep the agent from reasoning again after a sub-workflow has finished." },
        { title: "Grounding Answers in Official Documents", text: "The PERAK 2021 handbook and the KIP Kuliah guide are split into 1,000-character chunks (200 overlap), embedded with Hugging Face into 768-dimension vectors in Supabase, and the four most relevant chunks are retrieved for each question. Answers cite their sources and carry a disclaimer when they come from general AI knowledge." },
        { title: "Curating Noisy Search Results", text: "Google Custom Search is a general engine and cannot filter by context, so scholarship results were not always relevant. A query-generator agent builds regular or specific queries over a three-pass search loop, and a validator agent curates what comes back." },
        { title: "Response Time and Token Cost", text: "Routing takes 2 to 3 seconds and regulation answers stay under 10 seconds, but news and scholarship flows take longer than 10 seconds because of scraping and external APIs. The scholarship flow uses close to 10,000 tokens per request, and the others more than 4,000." },
        { title: "Error Handling Across Workflows", text: "The global error handler logs failures to Google Sheets, but notifying the user could not work because n8n's customData cannot be read across workflows. The thesis proposes storing the chat ID in an external database at the start of each run." },
      ],
      images: [
        { src: "/img/chatbot/architecture.webp", alt: "Main Agent Router flow diagram", caption: "Main Agent Router: one intent per message, routed to Regulation and KIP, News and Blog, Scholarship or General" },
        { src: "/img/chatbot/n8n-router.webp", alt: "Main Agent Router workflow on the n8n canvas", caption: "The Main Agent Router workflow on the n8n canvas" },
        { src: "/img/chatbot/rag-flow.webp", alt: "Regulation and KIP RAG answer flow diagram", caption: "Regulation and KIP flow: retrieve from the vector store, answer with sources, keep short-term memory" },
        { src: "/img/chatbot/indexing.webp", alt: "Document indexing workflow in n8n", caption: "Document indexing: Google Drive, text splitter, Hugging Face embeddings, Supabase vector store" },
        { src: "/img/chatbot/scholarship-flow.webp", alt: "Scholarship flow diagram", caption: "Scholarship flow: query generator, three-pass Google search loop, then curated recommendations" },
        { src: "/img/chatbot/telegram-kip.webp", alt: "Telegram chat answering a KIP Kuliah question with a source", caption: "Telegram: a KIP Kuliah answer that cites the official guide as its source" },
        { src: "/img/chatbot/telegram-disclaimer.webp", alt: "Telegram chat with a general-knowledge disclaimer", caption: "Telegram: a disclaimer when the answer is general knowledge, not an official document" },
        { src: "/img/chatbot/telegram-scholarship.webp", alt: "Telegram chat with scholarship recommendations", caption: "Telegram: curated scholarship recommendations from a live search" },
        { src: "/img/chatbot/telegram-news.webp", alt: "Telegram chat with campus news summaries", caption: "Telegram: campus news and blog summaries with links" },
      ],
  },
};
