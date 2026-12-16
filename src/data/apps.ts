export interface App {
  name: string;
  description: string;
  icon?: string; // path under /public
  appStoreUrl?: string;
  playStoreUrl?: string;
}

// Add apps here and they will appear on the home page.
// While this array is empty, a "coming soon" card is shown.
export const apps: App[] = [
  { name: 'menu llm', description: 'An interactive menu that lets you explore and ask questions about what is on offer.' },
  { name: 'budgIt', description: 'An app that teaches young people how to budget.' },
  { name: 'pantry', description: 'A meal schedule and grocery list app that keeps your kitchen organized.' },
];
