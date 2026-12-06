import { additionalResourcePageContent } from "./additionalResourcePageContent";

const baseResourcePageContent = [
  {
    slug: "ways-to-trade",
    title: "Ways to Trade",
    heroTitle: "Understanding Market Participation Paths",
    tagline: "Professional Orientation On Market Access And Trade Mechanics.",
    introduction:
      "VictoryLine provides a structured look at how different financial instruments are accessed across global liquidity centers. Providing you the foundational orientation, we ensure that your entry into the financial markets is based on a clear understanding of market structures rather than speculation.",
    description:
      "Understand spot markets, contracts and long or short exposure with Victory Line's educational guide to market participation.",
    heroImage: "/resources/ways-to-trade/img_top_banner.avif",
    heroAlt: "Illustration for market participation pathways",
    ctaLabel: "Schedule a Market Path Guidance",
  },
  {
    slug: "broker-ecosystem",
    title: "Broker Ecosystem",
    heroTitle: "Our Global Brokerage Network",
    tagline: "Connecting You To World-Class Liquidity And Regulated Providers.",
    introduction:
      "Victory Line functions as a professional bridge within the financial sector, identifying and vetting reputable brokerage firms that align with our high standards for regulatory compliance and operational stability. We recognize that the choice of a broker is one of the most significant decisions a market participant can make, as it dictates the safety of funds, the quality of execution, and the range of available instruments. Our role is to simplify this selection process by providing a curated network of global providers",
    description:
      "Learn how Victory Line introduces clients to third-party brokers, provider standards, account opening and referral relationships.",
    heroImage: "/resources/broker-ecosystem/img_top_banner.avif",
    heroAlt: "Illustration for the Victory Line broker ecosystem",
    ctaLabel: "Schedule a Network Consultation",
  },
  {
    slug: "platform-setup",
    title: "Platform Setup",
    heroTitle: "Technical Support for MT4 & MT5",
    tagline: "Professional assistance for setting up your primary trading interface.",
    introduction:
      "VictoryLine provides the necessary mentorship to help you install and configure MetaTrader 4 and MetaTrader 5, which serve as the primary gateways to global financial markets. We focus on ensuring that you are technically prepared and fully understand the operational features of these platforms before you connect to a live broker server. Our support is strictly educational and technical, focusing on the framework of the software rather than the provision of trading signals or automated strategies. By establishing a solid technical foundation, we help you navigate the complexities of platform management with precision and regulatory awareness.",
    description:
      "Learn about MetaTrader 4 and 5 installation, server setup and workspace orientation through Victory Line's educational technical guidance.",
    heroImage: "/resources/platform-setup/img_top_banner.avif",
    heroAlt: "Illustration for MetaTrader platform setup",
    ctaLabel: "Schedule Technical Platform Support",
  },
  {
    slug: "operational-guides",
    title: "Operational Guides",
    heroTitle: "Managing Your Broker Account",
    tagline: "Procedural guides for deposits, withdrawals, and account verification.",
    introduction:
      "VictoryLine provides essential administrative mentorship to help you understand the procedural requirements of maintaining a relationship with a regulated broker. We focus on the logistical aspects of account management, ensuring you are familiar with the documentation and security protocols required by third-party platforms. Our role is strictly educational, helping you navigate the administrative portal of your broker without ever taking custody of your funds or managing your accounts directly. By understanding these operational workflows, you can maintain a secure and compliant relationship with your financial service providers while focusing on your market participation.",
    description:
      "Find educational guidance on broker KYC, funding and withdrawals, with clear boundaries around client funds and broker account management.",
    heroImage: "/resources/operational-guides/img_top_banner.avif",
    heroAlt: "Illustration for broker account operations",
    ctaLabel: "Schedule an Operational Consultation",
  },
  {
    slug: "analysis-tools",
    title: "Analysis Tools",
    heroTitle: "Professional Market Analysis Utilities",
    tagline: "Tools to help you visualize and understand market data.",
    introduction:
      "VictoryLine provides the technical orientation required to utilize professional analysis utilities effectively within global trading environments. We focus on teaching participants how to interpret raw market data, economic indicators, and technical charts to form an independent perspective on market behavior. Our role is strictly educational, ensuring you understand how to navigate the analytical features of a broker’s platform without providing specific trading recommendations or signals. By mastering these research tools, you can approach the financial markets with a structured methodology based on factual data and historical price action.",
    description:
      "Explore educational guidance on economic calendars, technical indicators and market news to support independent market research.",
    heroImage: "/resources/analysis-tools/img_top_banner.avif",
    heroAlt: "Illustration for market analysis tools",
    ctaLabel: "Schedule an Analysis Consultation",
  },
  {
    slug: "client-portal",
    title: "Client Portal",
    heroTitle: "Victory Line Client Portal",
    tagline: "Your central hub for consultation and subscription management.",
    introduction:
      "The Victory Line Client Portal serves as a secure, centralized environment where participants manage their professional relationship with our firm. This interface is designed to provide seamless access to your annual consultation plans, allowing you to track your subscription status and interact with our support team efficiently. As an SCA-licensed entity, we ensure that your data and account history are handled with the highest standards of security. The portal is strictly for managing your educational and consultation services with Victory Line and does not involve the handling of trading capital or the execution of financial transactions, which remain the responsibility of your chosen third-party broker.",
    description:
      "Learn how the Victory Line client portal supports consultation subscriptions, support tickets and educational resources without handling trading funds.",
    heroImage: "/resources/client-portal/img_top_banner.avif",
    heroAlt: "Illustration for the Victory Line client portal",
    ctaLabel: "Contact us about Client Portal access",
  },
];

export const resourcePageContent = [
  ...baseResourcePageContent,
  ...additionalResourcePageContent,
];
