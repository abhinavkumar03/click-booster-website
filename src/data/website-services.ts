export type WebsiteService = {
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

export const websiteServices: WebsiteService[] = [
  {
    slug: "custom-website",
    title: "Custom Website Development",
    shortDescription:
      "Tailored websites designed around your brand, functionality and business requirements.",
    metaTitle: "Custom Website Development Services",
    metaDescription:
      "Get a custom-built website designed around your business requirements, brand identity and customer experience.",
    intro:
      "Your business deserves more than a generic template. We plan and develop custom websites around your specific requirements, with attention to design, functionality, performance and future growth.",
    idealFor: [
      "Businesses with unique website requirements",
      "Brands looking for a distinctive online presence",
      "Companies needing custom features or integrations",
    ],
    benefits: [
      "Design tailored to your brand and audience",
      "Features based on your business requirements",
      "Responsive experience across devices",
      "SEO-friendly technical foundation",
      "Scalable architecture for future improvements",
    ],
    deliverables: [
      "Requirement analysis and project planning",
      "Website UI and development",
      "Responsive layouts",
      "Contact forms and agreed integrations",
      "Testing and deployment assistance",
    ],
    faqs: [
      {
        question: "What is custom website development?",
        answer:
          "It is the process of designing and developing a website around your specific business needs instead of relying entirely on a pre-built template.",
      },
      {
        question: "Can you add custom functionality?",
        answer:
          "Yes. Features and integrations can be planned according to your requirements, technical feasibility and project scope.",
      },
      {
        question: "Will my custom website work on mobile devices?",
        answer:
          "Yes. Responsive design is included in our development approach so the website can adapt to mobile, tablet and desktop screens.",
      },
    ],
  },
  {
    slug: "business-website",
    title: "Business Website Development",
    shortDescription:
      "Professional business websites that communicate your value and help generate enquiries.",
    metaTitle: "Business Website Development Services",
    metaDescription:
      "Build a professional, responsive business website that presents your services and helps potential customers contact you.",
    intro:
      "A professional website helps customers understand your business, explore your services and take the next step. We create business websites with clear messaging, intuitive navigation and enquiry-focused layouts.",
    idealFor: [
      "Small and medium-sized businesses",
      "Professional service providers",
      "Consultants and agencies",
    ],
    benefits: [
      "Professional brand presentation",
      "Clear service and contact information",
      "Mobile-friendly user experience",
      "Search-friendly page structure",
      "Clear calls to action",
    ],
    deliverables: [
      "Website structure and page planning",
      "Homepage and inner pages",
      "Service and contact sections",
      "Responsive development",
      "Basic on-page SEO setup",
    ],
    faqs: [
      {
        question: "What pages should a business website have?",
        answer:
          "Most business websites need a homepage, about page, service pages and contact page. The final structure depends on your business and audience.",
      },
      {
        question: "Can you redesign my existing business website?",
        answer:
          "Yes. We can review your current website and plan a redesign based on your goals, content and technical requirements.",
      },
      {
        question: "Can customers contact me through the website?",
        answer:
          "Yes. We can include enquiry forms and other agreed contact options so visitors can reach your business.",
      },
    ],
  },
  {
    slug: "ecommerce-website",
    title: "E-commerce Website Development",
    shortDescription:
      "Online stores that make it easier for customers to browse products and place orders.",
    metaTitle: "E-commerce Website Development Services",
    metaDescription:
      "Develop a responsive online store with product pages, shopping cart and suitable payment integrations.",
    intro:
      "Take your products online with an e-commerce website built around your catalogue, customers and order process. We plan the shopping experience to make product discovery and purchasing straightforward.",
    idealFor: [
      "Retail and D2C brands",
      "Businesses selling products online",
      "Businesses moving from offline to online sales",
    ],
    benefits: [
      "Organised product catalogues",
      "Mobile-friendly shopping experience",
      "Shopping cart and checkout functionality",
      "Payment integration based on requirements",
      "Clear product and category navigation",
    ],
    deliverables: [
      "Store structure and product categories",
      "Product listing and detail pages",
      "Cart and checkout setup",
      "Agreed payment and shipping integrations",
      "Testing of the shopping journey",
    ],
    faqs: [
      {
        question: "Can you integrate online payments?",
        answer:
          "Yes. Payment gateway integration can be included based on your preferred provider, account eligibility and project requirements.",
      },
      {
        question: "Can I manage products myself?",
        answer:
          "Product management options depend on the platform and solution selected. We can plan an appropriate content or store management setup.",
      },
      {
        question: "Can you migrate my existing online store?",
        answer:
          "Migration can be assessed based on your current platform, product data, customer data and integration requirements.",
      },
    ],
  },
  {
    slug: "landing-pages",
    title: "Landing Page Development",
    shortDescription:
      "Focused landing pages designed around a specific offer, campaign or conversion goal.",
    metaTitle: "Landing Page Design and Development",
    metaDescription:
      "Create responsive, campaign-focused landing pages for advertising, lead generation and product promotions.",
    intro:
      "A landing page should make one offer or action easy to understand. We build focused pages with clear messaging, relevant content and prominent calls to action for your campaigns.",
    idealFor: [
      "Google Ads and Meta Ads campaigns",
      "Lead generation campaigns",
      "Product and service promotions",
    ],
    benefits: [
      "Focused messaging and page structure",
      "Clear calls to action",
      "Responsive design",
      "Fast and lightweight implementation",
      "Analytics and conversion tracking support",
    ],
    deliverables: [
      "Campaign and audience requirement review",
      "Landing page design and development",
      "Enquiry form integration",
      "Responsive testing",
      "Agreed analytics and tracking setup",
    ],
    faqs: [
      {
        question: "What is the difference between a website and a landing page?",
        answer:
          "A website usually serves several purposes and contains multiple pages. A landing page is focused on a particular campaign, offer or action.",
      },
      {
        question: "Can you connect a landing page to Meta Ads?",
        answer:
          "Yes. We can support the agreed tracking setup, including Meta Pixel events, subject to the website and advertising account configuration.",
      },
      {
        question: "Can I use the landing page for Google Ads?",
        answer:
          "Yes. We can structure the page around the campaign and its target keywords, while considering usability and landing page experience.",
      },
    ],
  },
  {
    slug: "website-redesign",
    title: "Website Redesign",
    shortDescription:
      "Improve an existing website's design, usability, structure and mobile experience.",
    metaTitle: "Website Redesign Services",
    metaDescription:
      "Refresh your existing website with improved design, responsive layouts, clearer content and better usability.",
    intro:
      "An outdated or difficult-to-use website can make it harder for customers to understand your business. We review your existing site and plan improvements to its design, content structure and user experience.",
    idealFor: [
      "Businesses with outdated websites",
      "Brands with inconsistent online presentation",
      "Websites that need better mobile usability",
    ],
    benefits: [
      "Updated visual design",
      "Improved navigation and content hierarchy",
      "Responsive layouts",
      "Performance and technical review",
      "SEO considerations during migration or redesign",
    ],
    deliverables: [
      "Existing website review",
      "Redesign recommendations",
      "Updated page layouts",
      "Development and content migration as agreed",
      "Testing before launch",
    ],
    faqs: [
      {
        question: "Will I lose my existing Google rankings after a redesign?",
        answer:
          "Rankings cannot be guaranteed. We plan redirects, preserve important URLs where possible and consider existing SEO elements to reduce avoidable disruption.",
      },
      {
        question: "Can you redesign only selected pages?",
        answer:
          "Yes. The project can cover selected pages or the complete website depending on your priorities.",
      },
      {
        question: "Can I keep my existing domain?",
        answer:
          "Yes. A redesign does not normally require changing your domain name.",
      },
    ],
  },
  {
    slug: "website-maintenance",
    title: "Website Maintenance",
    shortDescription:
      "Ongoing website care to help keep your site updated, secure and functioning properly.",
    metaTitle: "Website Maintenance and Support Services",
    metaDescription:
      "Keep your website maintained with agreed updates, backups, checks and technical support.",
    intro:
      "Launching a website is only one part of managing your online presence. Regular maintenance helps identify issues, keep content updated and maintain the website's technical health.",
    idealFor: [
      "Businesses with live websites",
      "Teams without dedicated website developers",
      "Organisations needing ongoing technical assistance",
    ],
    benefits: [
      "Regular website checks",
      "Content and agreed feature updates",
      "Backup planning where supported",
      "Technical issue investigation",
      "Ongoing support based on an agreed scope",
    ],
    deliverables: [
      "Website health review",
      "Agreed content and technical updates",
      "Backup and update checks where applicable",
      "Issue reporting",
      "Maintenance summary based on the service plan",
    ],
    faqs: [
      {
        question: "What does website maintenance include?",
        answer:
          "It can include updates, backups, monitoring and technical fixes depending on your website platform and selected maintenance scope.",
      },
      {
        question: "Do I need monthly website maintenance?",
        answer:
          "The frequency depends on your platform, integrations, update requirements and how frequently your website changes.",
      },
      {
        question: "Can you maintain a website developed by another company?",
        answer:
          "We can first review the website, its technology and access requirements to determine whether ongoing support is feasible.",
      },
    ],
  },
];
