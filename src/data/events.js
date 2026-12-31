import { CYBERZEN } from "./site.js";

export function isPastEvent(event) {
  return event.status === "past" || Date.parse(event.date) < Date.now();
}

export const EVENTS = [
  {
    id: "techno-kreaticon-4",
    slug: "techno-kreaticon-4",
    title: "TECHNO KREATICON 4.0",
    aboutTitle: "About Techno Kreaticon",
    description:
      "CyberZen organized TECHNO KREATICON 4.0, a 24-hour hackathon at PPG Institute of Technology in Coimbatore. Students from across Tamil Nadu teamed up to solve real-world problems.",
    status: "past",
    venue: "Coimbatore, Tamil Nadu",
    organizers: [CYBERZEN.name],
    videoUrl: "/techno-kreaticon-4.mp4?v=8437",
    sections: [
      {
        title: "Hackathon highlights",
        paragraphs: [
          "Teams had 24 hours to build and present their projects to a panel of judges. Industry mentors guided participants as they developed their ideas.",
        ],
      },
      {
        title: "About CyberZen",
        paragraphs: [CYBERZEN.description],
      },
    ],
  },
];
