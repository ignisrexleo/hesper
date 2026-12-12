type Question = { q: string; o: readonly string[]; a: number; why: string };
export type QuestionArt = { src: string; dark?: string; high?: string; alt: string };
export type FeedbackMatch = { stem: string; correct: string; feedback: string; art: QuestionArt };

// Call with the exact asked question, before localisation. Option rotation is harmless;
// a changed stem, correct answer or feedback deliberately invalidates the image.
export function matchFeedbackArt(matches: readonly FeedbackMatch[], q: Question): QuestionArt | undefined {
  return matches.find(entry => entry.stem === q.q && entry.correct === q.o[q.a] && entry.feedback === q.why)?.art;
}
