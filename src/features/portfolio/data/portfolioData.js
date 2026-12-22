// Each screenshot is stored as WebP in two widths; the browser picks the one that fits.
const screenshot = (path, height, width) => ({
  src: `${path}-960.webp`,
  srcSet: `${path}-960.webp 960w, ${path}-1920.webp 1920w`,
  full: `${path}-1920.webp`,
  width,
  height,
})

export const portfolioData = {
  profile: {
    name: 'Phineas Ho',
    fullName: 'Phineas (Phuong) Ho',
    role: 'AI Developer',
    location: 'Ho Chi Minh City, Vietnam',
    email: 'hovphuong1403@gmail.com',
    summary: 'I design and deliver end-to-end AI systems across RAG, LLM agents, speech processing, and computer vision — from model runtime to production infrastructure.',
    availability: 'Open to AI engineering opportunities',
    githubs: [
      { label: 'PhuongHo03', url: 'https://github.com/PhuongHo03' },
      { label: 'pMplayerI', url: 'https://github.com/pMplayerI' },
    ],
    resume: './documents/Phineas-Ho-Resume.pdf',
  },
  metrics: [
    { value: '3+', label: 'AI domains' },
    { value: '15', label: 'Public projects' },
    { value: '3.71', label: 'GPA / 4.0' },
  ],
  focus: [
    { number: '01', title: 'LLM & RAG', text: 'Agentic research, adaptive retrieval, reranking, citations, verifier loops, and local model runtimes.' },
    { number: '02', title: 'Speech AI', text: 'Whisper ASR, speaker diarization, voice analytics, sentiment evaluation, and asynchronous processing.' },
    { number: '03', title: 'Computer Vision', text: 'Real-time YOLO inference, RTSP pipelines, event detection, alerts, and Vietnamese sign language.' },
  ],
  projects: [
    {
      index: '01', title: 'Multi-agent Chatbot', category: 'Advanced RAG · Agents', featured: true,
      description: 'A document Q&A and verifiable research platform with adaptive retrieval strategies and evidence-grounded generation.',
      detail: 'Uses heading-aware parsing, Qdrant retrieval, reranking, SSE streaming, multi-source research, and drafter–critic–reviser agents.',
      stack: ['LangGraph', 'vLLM', 'Qdrant', 'FastAPI', 'Next.js'],
      images: [
        {
          ...screenshot('./images/projects/multiagent/login', 1188, 2092),
          alt: 'NTC AI secure sign-in interface for the Multi-agent Chatbot platform',
          caption: 'Secure gateway to the RAG and contract workspace',
        },
        {
          ...screenshot('./images/projects/multiagent/page1', 1197, 2392),
          alt: 'NTC AI Assistant workspace with chat history, file management, web sources, and model selection',
          caption: 'Main AI assistant workspace for RAG conversations',
          position: 'left center',
        },
        {
          ...screenshot('./images/projects/multiagent/page2', 1197, 2392),
          alt: 'NTC AI Assistant summarizing key information retrieved from an uploaded PDF document',
          caption: 'Document-grounded RAG response with the selected source file',
          position: 'left center',
        },
      ],
      url: 'https://github.com/pMplayerI/multiagentchatbot', color: 'cyan',
    },
    {
      index: '02', title: 'OmniCall', category: 'Meeting Intelligence · RAG', featured: true,
      description: 'A meeting-focused RAG system that turns call and meeting content into searchable, context-aware knowledge.',
      detail: 'Combines local LLM execution with Milvus vector retrieval for private, organization-ready meeting intelligence.',
      stack: ['Python', 'Milvus', 'Ollama', 'RAG'],
      images: [
        {
          ...screenshot('./images/projects/omnicall/login', 1197, 2392),
          alt: 'OmniCall login and registration interface for the meeting intelligence platform',
          caption: 'Secure access to the meeting intelligence workspace',
        },
        {
          ...screenshot('./images/projects/omnicall/page1', 1197, 2392),
          alt: 'OmniCall workspace with meeting list and new meeting action',
          caption: 'Meeting workspace with processing status and meeting selection',
          position: 'left center',
        },
        {
          ...screenshot('./images/projects/omnicall/page2', 1197, 2392),
          alt: 'OmniCall grounded meeting chat with semantic search results and citations',
          caption: 'Grounded meeting Q&A with semantic retrieval and citations',
          position: 'left center',
        },
      ],
      url: 'https://github.com/PhuongHo03/omnicall', color: 'blue',
    },
    {
      index: '03', title: 'Voice Sentiment', category: 'Speech AI · Analytics', featured: true,
      description: 'Production-oriented call center analytics with speech-to-text, ONNX speaker diarization, semantic role mapping, sentiment analysis, and agent performance scoring.',
      detail: 'An asynchronous multi-worker architecture connects FastAPI, RabbitMQ, PostgreSQL, Redis, MinIO, Prometheus, faster-whisper, and self-hosted LLMs.',
      stack: ['Whisper', 'WeSpeaker', 'FastAPI', 'RabbitMQ', 'React'],
      images: [],
      url: 'https://github.com/PhuongHo03/voice-sentiment', color: 'violet',
    },
    {
      index: '04', title: 'FireSafe', category: 'Computer Vision · Realtime',
      description: 'A real-time fire and smoke monitoring platform for IP cameras, designed around batched YOLO inference and operational alerting.',
      detail: 'Processes RTSP streams, creates annotated evidence, debounces duplicate events, stores snapshots, and distributes alerts through queues and Telegram.',
      stack: ['YOLO', 'OpenCV', 'RTSP', 'Redis', 'MinIO'],
      images: [],
      url: 'https://github.com/PhuongHo03/firesafe', color: 'orange',
    },
    {
      index: '05', title: 'Vietnamese Sign Language', category: 'Computer Vision · Accessibility',
      description: 'A webcam-based application that recognizes Vietnamese hand signs, assembles text, and speaks the result aloud.',
      detail: 'YOLOv8 and OpenCV process the camera feed while Flask-Socket.IO delivers realtime frames, labels, and generated speech to the browser.',
      stack: ['YOLOv8', 'OpenCV', 'Flask', 'Socket.IO', 'TTS'],
      images: [],
      url: 'https://github.com/pMplayerI/signlanguage', color: 'pink',
    },
    {
      index: '06', title: 'Speech-to-Text Platform', category: 'Speech AI · Asynchronous Processing',
      description: 'A local-first platform for asynchronous audio transcription, realtime job tracking, upload history, and infrastructure monitoring.',
      detail: 'FastAPI and Kong receive audio uploads, Celery processes LangGraph and Groq Whisper transcription jobs, while Redis, PostgreSQL, MinIO, and WebSocket updates coordinate the workflow.',
      stack: ['Groq Whisper', 'LangGraph', 'FastAPI', 'Celery', 'Next.js'],
      images: [],
      url: 'https://github.com/pMplayerI/stt', color: 'lime',
    },
  ],
  experiments: [
    { title: 'BERT Sentiment Analysis', type: 'NLP', url: 'https://drive.google.com/drive/folders/1TbLdcxBysc_i5ClxKq4PFgqixZQpPp1e' },
    { title: 'Vehicle Detection', type: 'Computer Vision', url: 'https://drive.google.com/drive/folders/1sleSbBoTrYgK4PHB0XEbPdS84tCz6Fuv' },
    { title: 'Helmet Detection', type: 'Computer Vision', url: 'https://drive.google.com/drive/folders/19YosX0xmiijxQhWnCDPLQFmoHfnvYJkJ' },
    { title: 'Banana Detection', type: 'Computer Vision', url: 'https://drive.google.com/drive/folders/1iSZH5U13s0ZDYVLNnj_ZvLC9aPdXRKke' },
    { title: 'Video Summarization', type: 'Computer Vision', url: 'https://drive.google.com/drive/folders/1Adm-iNk93D0zf4ssXU5vI2gP2iGg9Tev' },
    { title: 'Electricity Predictor', type: 'Machine Learning', url: 'https://drive.google.com/drive/folders/1vIe8__xDcgBemgkY5mK1xrbj6xE7HIqo' },
    { title: 'Spam Email Classification', type: 'NLP', url: 'https://drive.google.com/drive/folders/1og7p6LIBzN6B_V9qSMnG8frbZrGsV5US' },
  ],
  skills: [
    { group: 'AI / ML', items: ['RAG', 'LangGraph', 'LLM Agents', 'Embeddings', 'Reranking', 'YOLO', 'Whisper', 'ONNX'] },
    { group: 'Backend', items: ['Python', 'FastAPI', 'Spring Boot', 'Flask', 'REST', 'SSE', 'Socket.IO'] },
    { group: 'Data & Infra', items: ['PostgreSQL', 'Qdrant', 'Milvus', 'Redis', 'MinIO', 'RabbitMQ', 'Docker', 'Prometheus'] },
    { group: 'Frontend', items: ['Next.js', 'React', 'TypeScript'] },
  ],
}
