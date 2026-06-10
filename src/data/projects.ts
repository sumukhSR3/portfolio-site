export interface Project {
  title: string;
  description: string;
  tech: string[];
  gradient: string;
  icon: string;
  github?: string;
}

export const projects: Project[] = [
  {
    title: "FaceNEmotion",
    description:
      "Real-time facial emotion recognition system using deep learning and computer vision. Classifies 7 emotions from live video streams with high accuracy using CNNs and AWS Rekognition for batch processing.",
    tech: ["Python", "PyTorch", "OpenCV", "AWS Rekognition", "FastAPI"],
    gradient: "from-violet-500/20 to-purple-600/20",
    icon: "Smile",
    github: "https://github.com/sumukhSR3/facenemotion",
  },
  {
    title: "AI Mental Health",
    description:
      "LLM-powered mental health companion that performs sentiment analysis, detects emotional distress signals, and provides personalized coping resources using RAG and fine-tuned language models.",
    tech: ["Python", "LangChain", "FAISS", "FastAPI", "Streamlit"],
    gradient: "from-blue-500/20 to-cyan-600/20",
    icon: "Brain",
    github: "https://github.com/sumukhSR3/ai_mentalhealth",
  },
  {
    title: "Motion Sensor ML",
    description:
      "IoT motion detection pipeline that uses ML models to classify movement patterns from sensor data in real-time. Includes anomaly detection and edge deployment via containerized inference.",
    tech: ["Python", "TensorFlow", "Raspberry Pi", "MQTT", "Docker"],
    gradient: "from-emerald-500/20 to-teal-600/20",
    icon: "Activity",
    github: "https://github.com/sumukhSR3/motion_sensor",
  },
  {
    title: "Aetherpool",
    description:
      "Aetherpool connects to a running Bitcoin Core node over ZeroMQ and JSON-RPC. It ingests raw transactions and mempool sequence events, parses wire data through zero-copy std::span views, maintains a lock-free dependency DAG of in-flight transactions, and computes Child-Pays-For-Parent (CPFP) package feerates in real time. A read-only REST API exposes mempool statistics and on-demand block templates without blocking the ZMQ ingestion path.",
    tech: ["C++", "Python", "Shell", "Dockerfile", "Shell"],
    gradient: "from-amber-500/20 to-orange-600/20",
    icon: "Bitcoin",
    github: "https://github.com/sumukhSR3/Aetherpool",
  },
  {
    title: "xls20-predictor",
    description:
      "A highly optimized C++20 quantitative trading agent built for the XRP Ledger (XRPL). It monitors live XLS-20 NFT trades via WebSockets, calculates real-time price predictions using the Holt-Winters exponential smoothing model, and provides adaptive volatility bands to generate asynchronous BUY and SELL signals.",
    tech: ["C++20", "XRP Ledger", "WebSockets", "Holt-Winters", "Trading"],
    gradient: "from-pink-500/20 to-rose-600/20",
    icon: "TrendingUp",
    github: "https://github.com/sumukhSR3/xls20-predictor",
  },
  {
    title: "MoviesHub",
    description:
      "AI-powered movie recommendation engine using collaborative filtering and NLP-based content similarity. Features a clean UI for discovery, ratings, and personalized watchlists.",
    tech: ["Python", "Scikit-learn", "React", "Node.js", "MongoDB"],
    gradient: "from-indigo-500/20 to-blue-600/20",
    icon: "Film",
    github: "https://github.com/sumukhSR3/movieshub",
  },
];
