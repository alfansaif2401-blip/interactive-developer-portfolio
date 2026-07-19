export interface Project {
  id: string;
  title: string;
  subtitle: string;
  challenge: string;
  solution: string;
  image: string;
  tech: string[];
  liveUrl: string;
  githubUrl: string;
}

export interface Certificate {
  id: string;
  type: "academic" | "certificate";
  title: string;
  issuer: string;
  date: string;
  description: string;
  image?: string;
  credentialId?: string;
  verifyUrl?: string;
}
