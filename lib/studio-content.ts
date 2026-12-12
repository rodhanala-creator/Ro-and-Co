export const capabilities = [
  { title: "Start with the problem", description: "See how people tackle the task today before deciding what to build." },
  { title: "Keep the first version focused", description: "Build the few things that make it worth using." },
  { title: "Make it easy to improve", description: "Leave the code and design in a state you can build on after launch." },
] as const;

export const services = [
  { number: "01", title: "Product Discovery & Design", description: "Define the problem, map the main workflow and test a prototype before committing to a build.", deliverables: ["Product brief","User flows","Interactive prototype","Interface design"] },
  { number: "02", title: "MVPs & Web Apps", description: "Get a focused first version into users’ hands, with the essentials working end to end.", deliverables: ["MVPs","Web applications","Dashboards","Customer portals"] },
  { number: "03", title: "Internal Tools", description: "Replace manual work or scattered spreadsheets with a tool that fits how your team works.", deliverables: ["Workflow apps","Admin tools","Reporting interfaces","System integrations"] },
  { number: "04", title: "AI & Automation", description: "Take repetitive steps out of a workflow when automation or AI makes it genuinely easier to do.", deliverables: ["Workflow automation","AI-assisted features","API integrations","Human review steps"] },
  { number: "05", title: "Product Launch Support", description: "Help people understand and start using what you’ve built.", deliverables: ["Product landing pages","Onboarding flows","Launch QA","Handover documentation"] },
] as const;

export const processSteps = [
  { number: "01", title: "Define", description: "Agree on the person, the problem and the outcome.", output: "A short brief and a realistic scope" },
  { number: "02", title: "Prototype", description: "Sketch the main workflow and test how it feels.", output: "A prototype you can try" },
  { number: "03", title: "Build", description: "Turn the agreed scope into working software and review it as we go.", output: "A testable product" },
  { number: "04", title: "Launch & Improve", description: "Check the key user journeys, ship and document what comes next.", output: "A release and a clear handover" },
] as const;
