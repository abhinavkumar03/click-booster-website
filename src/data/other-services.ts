export type OtherService = {
  slug: string;
  title: string;
  shortDescription: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  idealFor: string[];
  benefits: string[];
  deliverables: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
};

export const otherServices: OtherService[] = [
  {
    slug: "web-app-development",
    title: "Web & App Development",
    shortDescription:
      "Build functional, scalable digital products designed around your business requirements.",
    metaTitle: "Web & App Development Services | Click Booster",
    metaDescription:
      "Explore custom web application and mobile app development services from Click Booster.",
    intro:
      "We develop websites, web applications and mobile applications based on your business goals, user requirements and technical needs. From planning to deployment, we focus on usability, maintainability and reliable functionality.",
    idealFor: [
      "Businesses building a new digital product",
      "Startups developing an MVP",
      "Companies improving existing applications",
      "Businesses that need custom workflows or integrations",
    ],
    benefits: [
      "Solutions aligned with your business requirements",
      "Responsive and user-friendly interfaces",
      "Maintainable application architecture",
      "Integration with relevant APIs and services",
    ],
    deliverables: [
      "Requirement analysis and project planning",
      "UI implementation and application development",
      "API and database integration",
      "Testing and deployment support",
    ],
    faqs: [
      {
        question: "Can you develop a custom web application?",
        answer:
          "Yes. We can develop custom web applications based on your required features, workflows and technical scope.",
      },
      {
        question: "Do you develop mobile applications?",
        answer:
          "We can discuss Android and iOS application requirements and recommend an appropriate development approach.",
      },
      {
        question: "Can you improve an existing application?",
        answer:
          "Yes. We can review an existing application and discuss improvements, new features, performance and maintenance.",
      },
    ],
  },
  {
    slug: "meta-ads",
    title: "Meta & Paid Advertising",
    shortDescription:
      "Plan and manage paid advertising campaigns to reach relevant audiences and generate enquiries.",
    metaTitle: "Meta Ads & Paid Advertising Services | Click Booster",
    metaDescription:
      "Reach relevant audiences with Meta advertising and paid campaign management from Click Booster.",
    intro:
      "We help businesses plan, launch and manage paid advertising campaigns across platforms such as Facebook and Instagram. Our approach focuses on audience relevance, creative testing, tracking and ongoing campaign improvement.",
    idealFor: [
      "Businesses looking to generate qualified enquiries",
      "Brands promoting products or services",
      "Local businesses targeting specific locations",
      "Businesses testing paid acquisition channels",
    ],
    benefits: [
      "Campaigns aligned with defined business objectives",
      "Audience and location-based targeting",
      "Ad creative and messaging experiments",
      "Performance monitoring and optimization",
    ],
    deliverables: [
      "Campaign planning and account review",
      "Audience and campaign setup",
      "Ad copy and creative direction",
      "Pixel and conversion tracking review",
      "Performance reporting and optimization",
    ],
    faqs: [
      {
        question: "Do you manage Facebook and Instagram ads?",
        answer:
          "Yes. We provide Meta advertising campaign planning, setup, management and optimization.",
      },
      {
        question: "Is the advertising budget included in your service fee?",
        answer:
          "No. Advertising spend is generally paid directly by the client to the advertising platform. Our management fee is discussed separately.",
      },
      {
        question: "Can you help track leads from campaigns?",
        answer:
          "Yes. We can help configure suitable conversion tracking and review whether important campaign events are being recorded correctly.",
      },
    ],
  },
  {
    slug: "seo",
    title: "Search Engine Optimization",
    shortDescription:
      "Improve your website's search visibility through structured and sustainable SEO practices.",
    metaTitle: "SEO Services | Search Engine Optimization | Click Booster",
    metaDescription:
      "Improve website search visibility with technical, on-page and content SEO services from Click Booster.",
    intro:
      "Our SEO approach focuses on making your website easier for search engines to understand and more useful for visitors. We review technical foundations, page content and relevant search opportunities before recommending improvements.",
    idealFor: [
      "Businesses that want to improve organic search visibility",
      "New websites establishing SEO foundations",
      "Existing websites with technical SEO issues",
      "Businesses targeting relevant local searches",
    ],
    benefits: [
      "Improved website structure and crawlability",
      "More relevant page content and metadata",
      "Better understanding of search intent",
      "A foundation for long-term organic growth",
    ],
    deliverables: [
      "Website and technical SEO audit",
      "Keyword and search intent research",
      "On-page SEO recommendations",
      "Metadata and heading optimization",
      "Progress monitoring and reporting",
    ],
    faqs: [
      {
        question: "How long does SEO take to show results?",
        answer:
          "SEO is a long-term process. The timeline depends on your website, competition, industry and the work required. Specific ranking or traffic outcomes cannot be guaranteed.",
      },
      {
        question: "Do you provide local SEO?",
        answer:
          "Yes. We can work on relevant local search improvements, business information and location-focused website content.",
      },
      {
        question: "Can you audit my existing website?",
        answer:
          "Yes. We can review the website and identify technical, on-page and content-related improvement opportunities.",
      },
    ],
  },
  {
    slug: "social-media-management",
    title: "Social Media Management",
    shortDescription:
      "Build a consistent brand presence through planned content and social media management.",
    metaTitle: "Social Media Management Services | Click Booster",
    metaDescription:
      "Build a consistent social media presence with content planning and management from Click Booster.",
    intro:
      "We help businesses maintain a consistent presence on relevant social platforms through content planning, creative coordination and account management. Content and publishing plans are developed around your brand and audience.",
    idealFor: [
      "Small and growing businesses",
      "Brands that need consistent social content",
      "Businesses building awareness and engagement",
      "Companies that need help managing social accounts",
    ],
    benefits: [
      "Consistent brand communication",
      "Planned content rather than last-minute posting",
      "Visual consistency across social channels",
      "A structured approach to audience engagement",
    ],
    deliverables: [
      "Social media account review",
      "Content calendar planning",
      "Post and creative coordination",
      "Caption and hashtag planning",
      "Publishing and performance review",
    ],
    faqs: [
      {
        question: "Which social media platforms do you manage?",
        answer:
          "Platform selection depends on your audience and business goals. We can discuss Instagram, Facebook and other relevant channels.",
      },
      {
        question: "Do you create social media posts?",
        answer:
          "Yes. Content creation and creative requirements can be included in the agreed monthly scope.",
      },
      {
        question: "Will you guarantee followers or engagement?",
        answer:
          "No. We focus on consistent content and relevant strategies, but follower growth and engagement depend on several factors and cannot be guaranteed.",
      },
    ],
  },
  {
    slug: "video-editing",
    title: "Video & Creative Editing",
    shortDescription:
      "Create polished video and visual content for your brand, campaigns and social channels.",
    metaTitle: "Video Editing & Creative Services | Click Booster",
    metaDescription:
      "Get video editing and creative content support for your brand and marketing campaigns from Click Booster.",
    intro:
      "We help turn raw footage and creative ideas into polished content for digital platforms. Whether you need short-form social videos, promotional edits or advertising creatives, the work is planned around your brand and intended audience.",
    idealFor: [
      "Brands creating regular social media content",
      "Businesses running digital advertising campaigns",
      "Creators and professionals",
      "Companies producing promotional videos",
    ],
    benefits: [
      "Content adapted to different digital platforms",
      "Consistent visual presentation",
      "Clear messaging and structured storytelling",
      "Creative assets for marketing campaigns",
    ],
    deliverables: [
      "Short-form video editing",
      "Promotional and marketing video edits",
      "Social media creative designs",
      "Captions and basic motion graphics",
      "Platform-specific export formats",
    ],
    faqs: [
      {
        question: "Can you edit Reels and short-form videos?",
        answer:
          "Yes. We can edit short-form videos for platforms such as Instagram and YouTube Shorts.",
      },
      {
        question: "Do I need to provide the raw footage?",
        answer:
          "You can provide footage, images and brand assets. The exact inputs depend on the creative brief and agreed scope.",
      },
      {
        question: "Can you create ad creatives?",
        answer:
          "Yes. We can create video and static creatives for advertising campaigns based on your campaign objectives.",
      },
    ],
  },
];