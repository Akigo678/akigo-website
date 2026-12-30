// URL segment, menu label, former fragment on the investor landing page.
export const topics = [
  ["overview", "Overview", "overview"],
  ["business-model", "Business model", "business"],
  ["advantage", "Our advantage", "advantage"],
  ["revenue", "Revenue", "revenue"],
  ["market", "Market", "market"],
  ["technology", "Technology", "technology"],
  ["growth", "Growth strategy", "growth"],
  ["leadership", "Leadership", "leadership"],
  ["resources", "Resources", "resources"],
  ["contact", "Contact", "connect"],
] as const;

export type InvestorTopic = typeof topics[number][0] | "faq" | "home";
