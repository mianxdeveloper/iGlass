export interface ContentBlock {
  type: "heading1" | "heading2" | "heading3" | "paragraph" | "list";
  text?: string;
  items?: string[];
}

export interface Posts {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  description: string;
  content: ContentBlock[];
}

export const posts: Posts[] = [
  {
    id: "case1",
    title: "E-Commerce Redesign",
    subtitle: "Boosting conversion by 40%",
    image:
      "https://img.freepik.com/free-photo/showing-cart-trolley-shopping-online-sign-graphic_53876-133967.jpg?semt=ais_incoming&w=740&q=80",
    description:
      "How we revamped a major retailer’s website for speed, UX and sales.",
    content: [
      { type: "heading1", text: "E-Commerce Redesign" },
      {
        type: "paragraph",
        text: "Our team undertook a comprehensive overhaul of a leading e-commerce platform serving over 2 million monthly visitors. The old site was slow, cluttered, and unfriendly to mobile users. The goal was to create a seamless, high-performing shopping experience that drives conversions and brand loyalty.",
      },
      { type: "heading2", text: "Challenges" },
      {
        type: "paragraph",
        text: "Before our intervention, the retailer faced:",
      },
      {
        type: "list",
        items: [
          "65% checkout abandonment caused by long forms and poor mobile optimization.",
          "Slow load times averaging 7 seconds per page.",
          "Accessibility issues resulting in poor experiences for disabled users.",
          "Disjointed product search and filtering, frustrating returning customers.",
        ],
      },
      { type: "heading2", text: "Research & Insights" },
      {
        type: "paragraph",
        text: "We conducted a 6-week research phase including:",
      },
      {
        type: "list",
        items: [
          "User surveys with 1,500 customers to identify friction points.",
          "Heatmap analysis to understand click and scroll behavior.",
          "Competitive benchmarking against top 5 industry players.",
          "Stakeholder workshops with marketing, operations, and IT teams.",
        ],
      },
      { type: "heading2", text: "Solutions Implemented" },
      { type: "heading3", text: "1. Mobile-First Responsive Design" },
      {
        type: "paragraph",
        text: "We rebuilt templates using a mobile-first approach with optimized images and lazy loading.",
      },
      { type: "heading3", text: "2. Streamlined Checkout" },
      {
        type: "list",
        items: [
          "Reduced checkout from 5 steps to 2.",
          "Added guest checkout and address auto-complete.",
          "Integrated Apple Pay / Google Pay for faster payments.",
        ],
      },
      { type: "heading3", text: "3. Enhanced Search & Filtering" },
      {
        type: "list",
        items: [
          "Implemented Elasticsearch with typo-tolerance and predictive results.",
          "Added dynamic category filters and quick-add options.",
        ],
      },
      { type: "heading3", text: "4. Accessibility Compliance" },
      {
        type: "list",
        items: [
          "WCAG 2.1 AA standards across all templates.",
          "Color-contrast adjustments and ARIA labels.",
        ],
      },
      { type: "heading2", text: "Results" },
      {
        type: "list",
        items: [
          "Conversion rate increased 40% within two months of launch.",
          "Page load time reduced from 7s to 2.5s.",
          "Customer satisfaction scores up 30% (from 62 to 81 NPS).",
          "Revenue per visitor up 22% year-on-year.",
        ],
      },
      { type: "heading2", text: "Key Takeaways" },
      {
        type: "list",
        items: [
          "Holistic research drives data-backed design decisions.",
          "Mobile-first approach is essential for modern e-commerce success.",
          "Accessibility improvements benefit all users, not just disabled ones.",
        ],
      },
    ],
  },
  {
    id: "case2",
    title: "Mobile Banking App",
    subtitle: "Secure & seamless banking",
    image:
      "https://plus.unsplash.com/premium_photo-1661301075857-63868ae88c00?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmFuayUyMGFwcHxlbnwwfHwwfHx8MA%3D%3D",
    description:
      "Design and development of a secure mobile banking experience.",
    content: [
      { type: "heading1", text: "Mobile Banking App" },
      {
        type: "paragraph",
        text: "For a mid-sized national bank, we developed a secure, high-performance cross-platform mobile banking application built with Flutter. The previous app was outdated, missing key features, and rated only 3.1 stars on app stores.",
      },
      { type: "heading2", text: "Problems Identified" },
      {
        type: "list",
        items: [
          "No biometric login, forcing users to enter credentials every time.",
          "Lack of real-time transaction alerts and spending insights.",
          "Clunky UI that confused non-tech-savvy customers.",
          "Outdated security libraries exposing the app to vulnerabilities.",
        ],
      },
      { type: "heading2", text: "Our Approach" },
      { type: "heading3", text: "User Research" },
      {
        type: "paragraph",
        text: "We interviewed 500 customers and 50 bank staff to shape feature priorities.",
      },
      { type: "heading3", text: "Technology Stack" },
      {
        type: "list",
        items: [
          "Flutter for iOS & Android with a single codebase.",
          "Firebase Cloud Messaging for instant push notifications.",
          "Bank-level encryption & AI fraud detection modules.",
        ],
      },
      { type: "heading2", text: "Key Features Delivered" },
      {
        type: "list",
        items: [
          "Fingerprint & Face ID authentication.",
          "Instant push notifications for every transaction.",
          "Personalized financial insights & budgeting tools.",
          "24/7 in-app chat support integrated with CRM.",
        ],
      },
      { type: "heading2", text: "Results Achieved" },
      {
        type: "list",
        items: [
          "Active users up 55% within three months.",
          "Customer support tickets down 35% due to in-app help.",
          "App Store rating improved from 3.1 to 4.6.",
          "Fraudulent transactions decreased 18% after AI integration.",
        ],
      },
      { type: "heading2", text: "Lessons Learned" },
      {
        type: "list",
        items: [
          "Security and convenience must coexist to win customer trust.",
          "Cross-platform frameworks can drastically cut time-to-market.",
          "Continuous feedback loops post-launch drive rapid improvements.",
        ],
      },
    ],
  },
  {
    id: "case3",
    title: "SaaS Dashboard UX",
    subtitle: "Reducing churn with better UX",
    image:
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/7be9a7213797631.674d3c5fb9ecb.png",
    description: "Revamped the analytics dashboard of a SaaS product.",
    content: [
      { type: "heading1", text: "SaaS Dashboard UX" },
      {
        type: "paragraph",
        text: "We redesigned a B2B SaaS analytics dashboard to improve usability, reduce churn, and increase adoption of advanced features. The old interface overwhelmed users with data and lacked personalization.",
      },
      { type: "heading2", text: "Challenges" },
      {
        type: "list",
        items: [
          "Users couldn’t locate key metrics quickly.",
          "No dark mode, poor accessibility.",
          "High churn among new sign-ups (40% in first 90 days).",
        ],
      },
      { type: "heading2", text: "Research & Discovery" },
      {
        type: "list",
        items: [
          "Customer interviews to understand pain points.",
          "Analytics review to see which pages had highest exit rates.",
          "Competitive analysis with leading SaaS dashboards.",
        ],
      },
      { type: "heading2", text: "Solutions" },
      { type: "heading3", text: "Customizable Widgets" },
      {
        type: "paragraph",
        text: "Users can drag-and-drop metrics most important to them.",
      },
      { type: "heading3", text: "Dark Mode & Accessibility" },
      {
        type: "paragraph",
        text: "WCAG-compliant colors and keyboard navigation.",
      },
      { type: "heading3", text: "Guided Onboarding Flow" },
      {
        type: "list",
        items: [
          "Interactive tutorials for new users.",
          "Contextual tips appearing only when needed.",
        ],
      },
      { type: "heading2", text: "Results" },
      {
        type: "list",
        items: [
          "Churn reduced 18% within 6 months.",
          "Feature adoption increased 32%.",
          "User NPS jumped from 24 to 47.",
          "Support tickets related to navigation down 40%.",
        ],
      },
      { type: "heading2", text: "Key Insights" },
      {
        type: "list",
        items: [
          "Empowering users with personalization reduces overwhelm.",
          "Small UX tweaks can have outsized impact on retention.",
          "Continuous user testing sustains long-term improvements.",
        ],
      },
    ],
  },
  {
    id: "case4",
    title: "Restaurant Website Revamp",
    subtitle: "Increasing online bookings",
    image:
      "https://img.freepik.com/premium-photo/website-landing-page-healthy-meal-prep-company_1269188-30406.jpg?semt=ais_incoming&w=740&q=80",
    description: "Redesigned a restaurant’s site to maximize reservations.",
    content: [
      { type: "heading1", text: "Restaurant Website Revamp" },
      {
        type: "paragraph",
        text: "We partnered with a fine-dining restaurant to modernize its digital presence and implement an online booking system. The restaurant had a loyal local customer base but struggled to attract new visitors due to an outdated website and no reservation functionality.",
      },
      { type: "heading2", text: "Problems" },
      {
        type: "list",
        items: [
          "No online booking system; all reservations via phone.",
          "Unresponsive design that broke on mobile devices.",
          "No SEO strategy, resulting in poor visibility on Google.",
        ],
      },
      { type: "heading2", text: "Our Solution" },
      { type: "heading3", text: "Responsive Design" },
      {
        type: "paragraph",
        text: "Created a visually rich, mobile-first design highlighting the restaurant’s ambiance and menu.",
      },
      { type: "heading3", text: "Integrated Booking Engine" },
      {
        type: "paragraph",
        text: "Embedded real-time reservation system with instant confirmation emails.",
      },
      { type: "heading3", text: "Local SEO Optimization" },
      {
        type: "list",
        items: [
          "Structured data for menu, hours, and reviews.",
          "Google Business Profile overhaul with new photos and posts.",
        ],
      },
      { type: "heading2", text: "Results" },
      {
        type: "list",
        items: [
          "Online reservations up 120% within 3 months.",
          "Organic search traffic increased 60%.",
          "Average order value from online booking up 15%.",
        ],
      },
      { type: "heading2", text: "Takeaways" },
      {
        type: "list",
        items: [
          "Even small businesses benefit from enterprise-level UX thinking.",
          "Combining design with SEO delivers compounding growth.",
        ],
      },
    ],
  },
];
