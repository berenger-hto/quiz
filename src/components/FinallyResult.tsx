import {Progress} from "@/components/ui/progress.tsx";
import {createPortal, type Dispatch, useEffect} from "react";
import confetti from "canvas-confetti";
import {Button} from "@/components/ui/button.tsx";
import type {StateUpdater} from "preact/hooks";
import {toast} from "sonner";

interface Props {
    finalResult: number
    quizzesLength: number
    duration?: string | null
    setFinal: Dispatch<StateUpdater<boolean>>
}

/**
 * Return the final result at the end of the quiz
 */

export function FinallyResult({finalResult, quizzesLength, duration, setFinal}: Props) {
    const value = (finalResult / quizzesLength) * 100
    useEffect(() => {
        if (value >= 50) {
            toast("Waouh 🔥 ! Tu peux faire une capture et partager à tes amis pour voir qui te bat sur ces défis", {
                duration: 6000
            })
            confetti()
            confetti()
        } else toast("😭 T'a pas assez de points !")
    })

    return createPortal(<div className="backdrop-blur h-dvh w-full flex items-center justify-center bg-card/50">
        <div className="w-100 max-[463px]:w-[90%]">
            <div>
                <p className="text-center text-xl mb-15">Ton score en {duration ? duration : "00:00"}</p>
                <div className="p-5 bg-card border rounded-xl">
                    <Progress value={value} />
                    <div className="mt-2 flex items-center justify-between">
                        <p className="text-sm">Résultat</p>
                        <p className=" text-sm">{finalResult} / {quizzesLength}</p>
                    </div>
                </div>
                <Button
                    className="mt-8 cursor-pointer"
                    onClick={() => setFinal(false)}
                >
                    Rejouer
                </Button>
            </div>
        </div>
    </div>, document.querySelector("#result")!)
}