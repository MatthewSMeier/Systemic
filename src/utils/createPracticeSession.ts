import { PracticeSession } from "@/types/practice";


export function createPracticeSession(
  challengeId: string
): PracticeSession {

  return {

    challengeId,

    currentSection: 0,


    requirements: {
      answer: "",
      completed: false,
    },


    capacity: {

      assumptions: {

        dailyUsers: 100_000_000,

        videosPerUser: 0.01,

        averageVideoSize: 200,

      },

      completed: false,

    },


    api: {

      endpoints: [],

      completed: false,

    },


    database: {

      tables: [],

      completed: false,

    },


    architecture: {

      nodes: [],

      edges: [],

      completed: false,

    },


    bottlenecks: {

      answer: "",

      completed: false,

    },

  };

}