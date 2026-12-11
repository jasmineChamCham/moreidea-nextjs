export const queryKeys = {
  mentors: ["mentors"] as const,
  mentorDetails: (id: string) => ["mentor", id, "details"] as const,
  quotes: ["quotes"] as const,
  mentorQuotes: (id: string) => ["mentor", id, "quotes"] as const,
  sources: ["sources"] as const,
  sourceIdeas: (id: string) => ["sourceIdeas", id] as const,
  anchors: ["anchors"] as const,
  relatedAnchors: (query: string) => ["relatedAnchors", query] as const,
  ideas: ["ideas"] as const,
};
