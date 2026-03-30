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
