export type Highlight = {
  id: string;
  title: string;
  badge: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageFit?: "cover" | "contain";
  cardWidth?: number;
  link?: string;
};

/**
 * Real proof, each linked to the post announcing it. Entries without an image
 * render as the blueprint-grid placeholder card, so adding one is optional.
 */
export const highlightsData: Highlight[] = [
  { id: "icpc-asia-west", title: "ICPC Asia West 2026 Onsite Qualifier, India Prelims Rank 175", badge: "ICPC", image: "/highlights/icpc-asia-west.webp", imageWidth: 903, imageHeight: 1200, imageFit: "contain" },
  { id: "dcn-hackathon", title: "Winner, DCN Hackathon", badge: "DCN", image: "/highlights/dcn-hackathon.webp", imageWidth: 1200, imageHeight: 1200 },
  { id: "modelx", title: "Winner, Model X competition as a solo entrant", badge: "Model X", image: "/highlights/modelx.webp", imageWidth: 1200, imageHeight: 900 },
  { id: "openai-buildathon", title: "Qualified for the OpenAI x NxtWave Buildathon regional round", badge: "OpenAI x NxtWave", image: "/highlights/openai-buildathon.webp", imageWidth: 1072, imageHeight: 740 },
  { id: "gemini-ambassador", title: "Google Gemini Student Ambassador, Pune", badge: "Google", image: "/highlights/gemini-ambassador.webp", imageWidth: 900, imageHeight: 1200 },
  { id: "hackathon-felicitation", title: "Felicitated for hackathon wins", badge: "JSPM RSCOE", image: "/highlights/hackathon-achievement.webp", imageWidth: 1200, imageHeight: 900 },
  { id: "appreciation-certificate", title: "Certificate of Appreciation, Department of IT, JSPM RSCOE (2025-26)", badge: "JSPM RSCOE", image: "/highlights/hackathon-appreciation.webp", imageWidth: 900, imageHeight: 1200, imageFit: "contain" },
  { id: "sih-2026", title: "Smart India Hackathon 2026: cleared the institute round for two problem statements", badge: "SIH 2026", image: "/highlights/sih-2026.webp", imageWidth: 1045, imageHeight: 783 },
  { id: "nvidia-6g", title: "Approved for the NVIDIA 6G Developer Program", badge: "NVIDIA", image: "/highlights/nvidia-6g.webp", imageWidth: 861, imageHeight: 715 },
  { id: "data-axle", title: "Winner, Data Axle National AI/ML Hackathon", badge: "Data Axle", image: "/highlights/data-axle.webp", imageWidth: 1030, imageHeight: 805 },
];