import type { Timestamp } from 'firebase/firestore';

export type QcmItem = { id:string; text: string; correct: boolean };

export type QuizzItem = {
  id: string;
  question: string;
  code: string | null;
  qcm: QcmItem[];
};

export type ResponseItem = {
  question?: string;
  correct?: string;
  incorrect?: string;
}
export type Score = {
  title : string;
  date: Timestamp;
  score: number;
}
export type User = {
  name:string;
  email:string;
  photoURL?:string;
  scores?:Score[];
  quizzes?:{}[];
  role?:'ADMIN'|'AUTHENTICATED';
}
