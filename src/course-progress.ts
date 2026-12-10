export type ProgressAnswers = Readonly<Record<string, string | boolean>>;
export type Completion = Readonly<{ done: number; total: number; percent: number }>;

function completion(done: number, total: number): Completion {
  const percent = !total ? 0 : done === total ? 100 : Math.min(99, Math.round(100 * done / total));
  return { done, total, percent };
}

/** Derive coverage from the current course and saved correct answers, never a stored percent. */
export function courseProgress<M extends { id: string }>(
  modules: readonly M[], questionKeys: (module: M) => readonly string[], answers: ProgressAnswers,
): { course: Completion; byModule: ReadonlyMap<string, Completion> } {
  const byModule = new Map<string, Completion>();
  const allQuestions = new Set<string>();
  for (const module of modules) {
    const keys = new Set(questionKeys(module));
    let done = 0;
    for (const key of keys) {
      allQuestions.add(key);
      if (Object.hasOwn(answers, key) && answers[key]) done++;
    }
    byModule.set(module.id, completion(done, keys.size));
  }
  let done = 0;
  for (const key of allQuestions) if (Object.hasOwn(answers, key) && answers[key]) done++;
  return { course: completion(done, allQuestions.size), byModule };
}
