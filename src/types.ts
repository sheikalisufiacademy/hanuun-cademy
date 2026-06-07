export interface Course {
  id: string;
  title: string;
  titleSomali: string;
  category: string;
  categorySomali: string;
  description: string;
  descriptionSomali: string;
  progressPercent: number;
  imageUrl: string;
  details: string[];
  duration: string;
  level: 'Beginner' | 'Core' | 'Advanced';
}

export interface Feature {
  id: string;
  title: string;
  titleSomali: string;
  description: string;
  descriptionSomali: string;
  iconName: string;
}

export interface QuranVerse {
  arabic: string;
  somali: string;
  english: string;
  reference: string;
}

export interface Enrollment {
  id: string;
  fullName: string;
  whatsappNumber: string;
  courseId: string;
  courseTitle: string;
  message: string;
  status: 'Pending' | 'Approved' | 'Active';
  createdAt: string;
}

export interface FAQItem {
  question: string;
  questionSomali: string;
  answer: string;
  answerSomali: string;
}
