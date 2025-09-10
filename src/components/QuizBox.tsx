import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNextCustom,
    CarouselPreviousCustom
} from "@/components/ui/carousel.tsx";
import {shuffle} from "@/functions/shuffle.ts";
import {useEffect, useMemo, useRef, useState} from "react";
import {ProgressBar} from "@/components/ProgressBar.tsx";
import {data} from "@/constants/data.ts";
import {finalResult as fr} from "@/functions/finalResult.ts";
import {toast} from "sonner";
import {QuizCard, type Result} from "@/components/QuizCard.tsx";
import {FinallyResult} from "@/components/FinallyResult.tsx";
import {formatTime} from "@/functions/formatTime.ts";

export function QuizBox() {
    const [progress, setProgress] = useState<number | null>(null)
    const [reset, setReset] = useState(Math.random())
    const [result, setResult] = useState<Result[]>([])
    const [final, setFinal] = useState(false)
    const [finalResult, setFinalResult] = useState(0)
    const quizzes = useMemo(() => shuffle(data).slice(0, 20), [reset])
    const timer = useRef<HTMLParagraphElement | null>(null)
    let i = 0

    useEffect(() => {
        /**
         * Clear states after quiz completion
         */
        const handleFinished = () => {
            try {
                if (result.length === quizzes.length) {
                    i = 0;
                    setFinalResult(fr(quizzes, result))
                    setProgress(0)
                    setFinal(true)
                    setResult([])
                    setReset(Math.random())
                } else {
                    toast("👋 Attention", {
                        description: "Tu dois choisir une réponse pour chaque question"
                    })
                }
            } catch {
                toast("Oops 😭: Une erreur s'est produite au calcul de ta moyenne. Essaie de recharger l'app")
            }
        }

        window.addEventListener("finish", handleFinished)
        return () => {
            window.removeEventListener("finish", handleFinished)
        }
    }, [result])

    useEffect(() => {
        const interval = setInterval(() => {
            if (timer.current) {
                i++;
                timer.current.textContent = formatTime(i)
            }
        }, 1000)

        return () => clearInterval(interval)
    }, [reset])

    if (final) return <FinallyResult
        finalResult={finalResult}
        quizzesLength={quizzes.length}
        duration={timer.current?.textContent}
        setFinal={setFinal}
    />

    return <div className="w-full h-[100vh] gap-7 flex flex-col items-center justify-center">
        <ProgressBar
            value={(progress as number) + 1}
            className="w-[500px] max-[555px]:w-[90%]"
            max={quizzes.length}
        />
        <div>
            <p ref={timer}>00:00</p>
        </div>
        <Carousel className="w-[500px] max-[555px]:w-[90%] relative flex flex-col gap-2">
            <CarouselContent>
                {quizzes.map((q, i) => (
                    <CarouselItem>
                        <QuizCard
                            data={q}
                            index={i}
                            setResult={setResult}
                        />
                    </CarouselItem>
                ))}
            </CarouselContent>
            <div className="flex items-center justify-between mt-2">
                <CarouselPreviousCustom
                    setState={setProgress}
                />
                <CarouselNextCustom
                    setState={setProgress}
                    max={quizzes.length}
                />
            </div>
        </Carousel>
    </div>
}
