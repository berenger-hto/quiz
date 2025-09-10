import {type Dispatch, type HTMLAttributes, useMemo, useState} from "react";
import {clsx} from "clsx";
import {Check} from "lucide-react"
import type {Quiz} from "@/constants/data.ts";
import {shuffle} from "@/functions/shuffle.ts";
import type {StateUpdater} from "preact/hooks";

export type Result = {
    id: number
    option: string
}

interface Props {
    data: Quiz
    index: number
    setResult: Dispatch<StateUpdater<Result[]>>
}

interface ResultProps extends HTMLAttributes<HTMLDivElement> {
    id: string
    active?: boolean
}

export function QuizCard({data, index, setResult}: Props) {
    const [select, setSelected] = useState<number | null>(null)
    const { id, question, options } = data
    const shuffleOptions = useMemo(() => shuffle(options), [])

    return <div className="bg-card border w-full p-4 rounded-xl shadow-[0px_0px_50px_-21px_rgba(0,_0,_0,_0.1)]">
        <div className="grid gap-1 mb-5" style={{gridTemplateColumns: "0fr 1fr"}}>
            <span>{index + 1}.</span>
            <p className="text-justify">
                {question}
            </p>
        </div>
        <div className="flex flex-col gap-2">
            {shuffleOptions.map((option, k) => (
               <Result
                   id={(k + 1).toString()}
                   active={select === k}
                   onClick={() => {
                       setSelected(k)
                       setResult(prev => {
                           const newPrev = prev.filter(p => p.id !== id)
                           return [...newPrev, {id, option}]
                       })
                   }}
               >
                   {option}
               </Result>
            ))}
        </div>
    </div>
}

const Result = ({className, id, active = false, children, ...props}: ResultProps) => {
    return <div className={clsx("bg-gray-50 dark:bg-[#222] p-3 flex items-center justify-between cursor-pointer border rounded-md hover:opacity-90 duration-200", active && "border-blue-200", className)} {...props}>
        <div className="flex gap-4 items-center">
            <div className="w-9 h-9 bg-gray-200 dark:bg-[#333] flex items-center justify-center rounded-md">{id}</div>
            <p>{children}</p>
        </div>
        {active && <Check className="shrink-0" />}
    </div>
}