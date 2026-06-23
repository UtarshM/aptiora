export interface Course {
  id: string;
  title: string;
  category: string;
  duration: string;
  level: string;
  desc: string;
  code: string;
}

export interface Internship {
  id: string;
  title: string;
  company: string;
  duration: string;
  stipend: string;
  details: string;
}

export interface Upskill {
  id: string;
  title: string;
  duration: string;
  format: string;
  target: string;
  desc: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "bot";
  text: string;
  timestamp: string;
}

export interface CareerRecommendationResponse {
  success: boolean;
  isAI: boolean;
  recommendedCourse: Course;
  recommendedInternship: Internship;
  recommendedUpskill: Upskill;
  explanation: string;
  suggestedNextSteps: string[];
}
