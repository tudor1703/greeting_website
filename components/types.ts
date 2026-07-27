export type Gift = {
  recipient: string;
  sender: string;
  title: string;
  subtitle: string;
  heroMessage: string;
  relationshipStart: string;
  nextAnniversary: string;
  finalMessage: string;
  footerMessage: string;
  theme: { accent: string; accentSoft: string; cream: string; wine: string };
  music: { title: string; artist: string; src: string };
  timeline: Array<{ date: string; title: string; description: string }>;
  photos: Array<{ src: string; alt: string; caption: string }>;
  reasons: string[];
  letter: string;
};
