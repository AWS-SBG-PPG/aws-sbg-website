import { CYBERZEN, SITE } from "./site.js";

export function isPastEvent(event) {
  return event.status === "past" || Date.parse(event.endDate ?? event.date) < Date.now();
}

export function eventSchedule(event) {
  const options = { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" };
  const formatter = new Intl.DateTimeFormat("en-IN", options);
  const start = new Date(event.date);
  return (event.endDate ? formatter.formatRange(start, new Date(event.endDate)) : formatter.format(start)) + " IST";
}

export const EVENTS = [
  {
    ...SITE.inauguration,
    id: "ppgit-inauguration",
    slug: "ppgit-inauguration",
    title: "AWS Student Builder Group Inauguration – PPGIT",
    organizers: [SITE.groupName],
    image: "/ppgit-inauguration.jpg",
    description:
      "The AWS Student Builder Group launch at PPGIT covers cloud basics, student resources and ways to get involved. Open exclusively to PPGIT students, with no AWS experience required.",
    sections: [{ title: "Agenda", paragraphs: SITE.inauguration.agenda }],
  },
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
    image: "/techno-kreaticon-4.jpg",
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
