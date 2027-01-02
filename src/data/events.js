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
    id: "technokreaticon-2027",
    slug: "technokreaticon-2027",
    image: "/technokreaticon-2027.svg",
    title: "TechnoKreaticon 4.0 × AWS",
    date: "2027-02-19T09:00:00+05:30",
    endDate: "2027-02-19T17:00:00+05:30",
    venue: "PPG Institute of Technology, Coimbatore",
    description:
      "Build a prototype in advance for the AWS Builder Challenge or create an interactive website live on 19 February in Open Innovation with Kiro.",
    tags: ["₹300 per participant", "Teams of 2–4", "Registration via Luma"],
    sections: [
      {
        title: "Registration",
        paragraphs: [
          "Register through Luma in teams of 2–4 and choose one track. The fee is ₹300 per participant. Bring your laptop and charger.",
        ],
      },
      {
        title: "Track 01 · AWS Builder Challenge",
        paragraphs: [
          "Choose one local problem. The AWS services listed for each challenge are suggestions. A proposed rule requires teams to integrate at least one AWS service.",
        ],
        items: [
          ["Kovai Commute", "Help commuters find another bus when a delay puts a connection at risk.", "Amazon EventBridge, AWS Lambda, Amazon DynamoDB, Amazon SNS, AWS Amplify"],
          ["Campus QueueLess", "Let students join a virtual queue and alert them when their turn is near.", "AWS Amplify, Amazon API Gateway, AWS Lambda, Amazon DynamoDB, Amazon SNS"],
          ["WaterWise Campus", "Spot unusual water use and alert campus staff to possible leaks.", "AWS IoT Core, AWS Lambda, Amazon DynamoDB, Amazon SNS"],
          ["FoodLoop", "Match surplus food with nearby organisations and coordinate pickups.", "AWS Amplify, AWS Lambda, Amazon DynamoDB, Amazon S3, Amazon SNS"],
          ["LocalHelp", "Help people check eligibility for public services using verified sources.", "Amazon Bedrock, AWS Lambda, Amazon S3, Amazon DynamoDB, AWS Amplify"],
          ["AccessAble Campus", "Find step-free routes and suggest a detour when a lift is out of service.", "AWS Amplify, AWS Lambda, Amazon DynamoDB, Amazon S3"],
        ],
      },
      {
        title: "Build and submit",
        paragraphs: [
          "Include a project summary, GitHub repository, demo video, technology stack and a working prototype or deployment link.",
        ],
        items: [
          ["1 February", "Problem statements released."],
          ["1–17 February", "Design, build and test your prototype."],
          ["17 February", "Proposed online submission deadline."],
          ["19 February", "Shortlisted teams present to the jury."],
        ],
      },
      {
        title: "Track 02 · Open Innovation with Kiro",
        paragraphs: [
          "Start from scratch on 19 February. Use Kiro to plan, build or test an interactive website in any language or framework. A frontend alone is enough. A backend and AWS integration are optional.",
          "Use original or licensed assets. Submit and demo your site on the day and explain where Kiro helped your team.",
        ],
        items: [
          ["Formula 1 / Beyond the Grid", "Let fans compare drivers, browse racing cars or explore a race calendar."],
          ["Marvel / Into the Multiverse", "Build a hero comparison tool or an interactive movie timeline."],
          ["Gaming / Enter the Arena", "Create a tournament bracket, player profiles or a leaderboard."],
          ["Your own idea", "Explore fashion, travel, anime, sports or a futuristic portfolio."],
        ],
      },
      {
        title: "Proposed Kiro judging criteria · 100 points",
        items: [
          ["Creativity and originality", "30 points"],
          ["User interface and experience", "25 points"],
          ["Functionality and interactivity", "20 points"],
          ["Effective use of Kiro", "15 points"],
          ["Presentation", "10 points"],
        ],
      },
    ],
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
