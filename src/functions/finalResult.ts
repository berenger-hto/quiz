import type {Result} from "@/components/QuizCard.tsx";
import type {Quiz} from "@/constants/data.ts";

/**
 * Calculate points
 */
export function finalResult(quizzes: Quiz[], results: Result[]) {
    let points = 0
    if (quizzes.length !== results.length) throw new Error("Une erreur s'est produite")
    quizzes.sort((a, b) => a.id - b.id);
    results.sort((a, b) => a.id - b.id);
    for (const q of quizzes) for (const r of results) if (q.id === r.id && q.answer === r.option) points++
    return points
}