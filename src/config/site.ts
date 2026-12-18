export interface NavDestination {
  id: string;
  code: string;
  label: string;
  subtitle: string;
}

export const SITE_CONFIG = {
  name: "Denis Yacob",
  monogram: "DY",
  tagline: "THINK BEYOND. BUILD BEYOND.",
  supportingTagline:
    "Exploring Artificial Intelligence, Engineering, Emerging Technologies, and Entrepreneurship.",
  corePhilosophy:
    "Explore Beyond Boundaries. Engineer What Doesn't Exist Yet.",
  personalMission:
    "To explore the intersection of intelligence, engineering, and entrepreneurship — transforming ambitious ideas into practical technologies that solve real-world problems.",
  personalPhilosophyQuote:
    "I don't want to simply use technology. I want to understand how it works, discover what it can become, and build solutions that create meaningful impact.",
  aboutHeadline: "Curiosity Is My Operating System.",
  entrepreneurshipHeadline:
    "Technology Is Not Just About What We Build. It's About What We Can Change.",
  researchHeadline: "Questions Lead to Discoveries.",
  contactHeadline: "Great Things Begin With Interesting Conversations.",
  contactSupporting:
    "Whether it's an interesting technical challenge, an ambitious idea, an opportunity to collaborate, or a conversation about emerging technology — let's connect.",
  finalBrandStatement:
    "Curious by Nature. Technical by Exploration. Entrepreneurial by Vision.",
  positioning:
    "Emerging technology builder with hands-on experience in AI and data-driven projects, developing software engineering and infrastructure skills, and exploring the entrepreneurial possibilities of technology.",
  terminalSequence: [
    "Initializing Innovation Engine...",
    "Exploring Artificial Intelligence...",
    "Engineering Digital Systems...",
    "Connecting Ideas to Reality...",
    "Status: Building What's Next.",
  ],
  /**
   * Verified public contact and social channels for Denis Yacob.
   */
  links: {
    email: "denisyacobstephen@gmail.com",
    github: "https://github.com/sdyacob",
    linkedin: "https://www.linkedin.com/in/denis-yacob-s/",
    x: "https://x.com/YacobMr1",
    medium: "https://medium.com/@denisyacob",
    substack: "https://substack.com/@denisyacob",
    discord: "https://discord.com/users/1305461543609176180",
  },
} as const;

export const NAV_DESTINATIONS: NavDestination[] = [
  {
    id: "about",
    code: "01",
    label: "ABOUT",
    subtitle: "Operating System & Journey",
  },
  {
    id: "technology",
    code: "02",
    label: "TECHNOLOGY",
    subtitle: "Ecosystem & Capabilities",
  },
  {
    id: "projects",
    code: "03",
    label: "PROJECTS",
    subtitle: "Engineering Archive",
  },
  {
    id: "research",
    code: "04",
    label: "RESEARCH",
    subtitle: "Inquiry & Exploration",
  },
  {
    id: "entrepreneurship",
    code: "05",
    label: "ENTREPRENEURSHIP",
    subtitle: "Builder's Mindset",
  },
  {
    id: "experiments",
    code: "06",
    label: "EXPERIMENTS",
    subtitle: "Interactive Sandbox",
  },
  {
    id: "contact",
    code: "07",
    label: "CONTACT",
    subtitle: "The Next Connection",
  },
];
