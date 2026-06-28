export interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatarUrl: string;
  rating: number;
  comment: string;
  location: string;
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export interface RABInput {
  wallA: number;
  wallB: number;
  wallC: number;
  wallD: number;
  ceilingHeight: number;
}

export interface SurveyData {
  name: string;
  whatsapp: string;
  location: string;
  workType: string;
  buildingArea: string;
  budget: string;
  notes: string;
  photoName?: string;
}
