import { CYBERZEN, SITE } from "./site.js";

export const EVENTS = [
  {
    id: "techno-kreaticon-4",
    slug: "techno-kreaticon-4",
    title: "TECHNO KREATICON 4.0",
    aboutTitle: "About Techno Kreaticon",
    description:
      "TECHNO KREATICON 4.0 is a Tamil Nadu–level 24-hour hackathon organized by AWS Student Builder Group and CyberZen at PPG Institute of Technology, Coimbatore. It brings together students, developers, designers, innovators, and entrepreneurs to solve real-world challenges through technology.",
    venue: "Coimbatore, Tamil Nadu",
    organizers: [SITE.groupName, CYBERZEN.name],
    videoUrl: "/techno-kreaticon-4.mp4",
    sections: [
      {
        title: "Why You Should Join TECHNO KREATICON 4.0",
        paragraphs: [
          "Participants will collaborate with talented teams, receive mentorship from industry experts, build impactful solutions within 24 hours, and showcase their innovation before an expert jury panel.",
          "Whether you’re passionate about software development, artificial intelligence, cybersecurity, UI/UX, cloud computing, or product innovation, TECHNO KREATICON 4.0 offers the perfect platform to learn, compete, and grow.",
        ],
      },
      {
        title: "About CyberZen",
        paragraphs: [CYBERZEN.description],
      },
    ],
  },
];
