import {Progress} from "@/components/ui/progress.tsx";
import {clsx} from "clsx";
import type {HTMLAttributes} from "react";

interface Props extends HTMLAttributes<HTMLDivElement> {
    value: number | null
    max: number
}

/**
 * Progress bar for quiz
 */
export function ProgressBar({className, value, max}: Props) {
    const progressValue = () => {
        if (!value) return 0
        return (value / max) * 100
    }

    return <div className={clsx("p-5 bg-card border rounded-xl", className)}>
        <Progress value={progressValue()} />
        <div className="mt-4 flex items-center justify-between">
            <p className="text-sm">Progression</p>
            <p className="text-[12px]">{!value ? 0 : value} / {max}</p>
        </div>
    </div>
}