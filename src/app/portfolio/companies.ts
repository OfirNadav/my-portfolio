export interface Company {
  name: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
  functions: string[];
  website: string;
  linkedin: string;
  image: string;
}

/** Work experience, newest first. Source: the CV in assets/docs. */
export const COMPANIES: Company[] = [
  {
    name: "Centraleyes",
    role: "Software Engineering Team Lead",
    period: "2018 – 2026",
    summary:
      "A cloud platform for governance, risk and compliance (GRC) that helps organizations manage their cyber risk.",
    highlights: [
      "Led and mentored a team of 10+ developers and QA engineers using Scrum.",
      "Architected and built the core GRC platform.",
      "Led the migration from legacy EC2 servers to serverless AWS Lambda, improving stability and scalability.",
      "Designed integrations with ServiceNow, Jira, Shodan and BinaryEdge.",
      "Ran system design, code reviews and performance appraisals.",
    ],
    functions: [
      "Team Leadership",
      "System Architecture",
      "Angular",
      "Node.js",
      "AWS Lambda",
      "Serverless",
      "API Integrations",
    ],
    website: "https://www.centraleyes.com/",
    linkedin: "https://www.linkedin.com/company/centraleyesgrc/",
    image: "assets/img/companies/centraleyes.webp",
  },
  {
    name: "Zinkerz",
    role: "Full-Stack Developer",
    period: "2016 – 2018",
    summary:
      "An education company offering online tutoring, test prep and college counseling.",
    highlights: [
      "Architected and built core features across multiple application suites.",
      "Worked with serverless technologies on Google Cloud and Firebase as an event-driven database.",
      "Kept quality and stability high across diverse technology stacks.",
    ],
    functions: [
      "Full-Stack Development",
      "JavaScript",
      "Google Cloud Platform",
      "Firebase",
      "Serverless",
    ],
    website: "https://zinkerz.com/",
    linkedin: "https://www.linkedin.com/company/zinkerz/",
    image: "assets/img/companies/zinkerz.webp",
  },
  {
    name: "MisterBit",
    role: "Front-End Developer",
    period: "2016 – 2017",
    summary:
      "A software house providing web development, consulting and training.",
    highlights: [
      "Delivered high-performance front-end applications for client companies.",
      "Clients included TOM (Tikkun Olam Makers), Taptica and Zinkerz.",
    ],
    functions: ["Front-End Development", "Web Applications", "Client Projects"],
    website: "https://www.misterbit.co.il/en/",
    linkedin: "https://www.linkedin.com/company/misterbit/",
    image: "assets/img/companies/misterbit.webp",
  },
];
