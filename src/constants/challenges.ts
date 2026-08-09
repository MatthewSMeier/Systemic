import { Challenge } from "@/types/challenge";

export const challenges: Challenge[] = [

  {
    id: "youtube",

    title: "Design YouTube",

    company: "Google",

    difficulty: "Hard",

    duration: "60 minutes",

    description:
      "Design a globally scalable video streaming platform supporting billions of users.",

    sections: [
      "Requirements",
      "Capacity Estimation",
      "API Design",
      "Database Schema",
      "Architecture",
      "Bottlenecks",
    ],

    theme: {
      primary: "#FF0000",
      primaryHover: "#CC0000",
      primaryLight: "rgba(255, 0, 0, 0.12)",
      border: "rgba(255, 0, 0, 0.35)",
      text: "#FF4D4D",
      gradient: "from-red-500 to-red-700",
    },
  },


  {
    id: "instagram",

    title: "Design Instagram",

    company: "Meta",

    difficulty: "Medium",

    duration: "45 minutes",

    description:
      "Design a photo-sharing platform with feeds, likes, comments, and messaging.",

    sections: [
      "Requirements",
      "Capacity Estimation",
      "API Design",
      "Database Schema",
      "Architecture",
      "Bottlenecks",
    ],

    theme: {
      primary: "#E1306C",
      primaryHover: "#C13584",
      primaryLight: "rgba(225, 48, 108, 0.12)",
      border: "rgba(225, 48, 108, 0.35)",
      text: "#F472B6",
      gradient: "from-pink-500 to-purple-600",
    },
  },


  {
    id: "uber",

    title: "Design Uber",

    company: "Uber",

    difficulty: "Hard",

    duration: "75 minutes",

    description:
      "Design a ride-sharing system connecting riders and drivers in real time.",

    sections: [
      "Requirements",
      "Location Services",
      "API Design",
      "Database Schema",
      "Architecture",
      "Bottlenecks",
    ],

    theme: {
      primary: "#FFFFFF",
      primaryHover: "#D4D4D4",
      primaryLight: "rgba(255, 255, 255, 0.10)",
      border: "rgba(255, 255, 255, 0.25)",
      text: "#E5E5E5",
      gradient: "from-slate-200 to-slate-500",
    },
  },


  {
    id: "netflix",

    title: "Design Netflix",

    company: "Netflix",

    difficulty: "Hard",

    duration: "60 minutes",

    description:
      "Design a video streaming platform with recommendations and global delivery.",

    sections: [
      "Requirements",
      "Capacity Estimation",
      "API Design",
      "Database Schema",
      "Architecture",
      "Bottlenecks",
    ],

    theme: {
      primary: "#E50914",
      primaryHover: "#B20710",
      primaryLight: "rgba(229, 9, 20, 0.12)",
      border: "rgba(229, 9, 20, 0.35)",
      text: "#FF4B55",
      gradient: "from-red-600 to-red-800",
    },
  },

];