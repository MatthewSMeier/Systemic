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
  },

];