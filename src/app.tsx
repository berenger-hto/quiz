import {QuizBox} from "@/components/QuizBox.tsx";
import {Toaster} from "@/components/ui/sonner.tsx";
import {Sun, Moon} from "lucide-react";
import {Button} from "@/components/ui/button.tsx";
import {useEffect, useState} from "react";
import {clsx} from "clsx";
import {useDarkMode} from "usehooks-ts";
import {toggleTheme} from "@/functions/toggleTheme.ts";
import {toast} from "sonner";

function App() {
    const [start, setStart] = useState(false)
    const { isDarkMode, toggle } = useDarkMode()
    useEffect(() => {
        toggleTheme(isDarkMode ? "add" : "remove")
    }, [isDarkMode])

    useEffect(() => {
        if (isDarkMode)
            toast("L'app peut être saccadé quand vous jouez en mode sombre. Vous pouviez changez de mode si vous le souhaiter en appuyant sur le bouton dans le coin droit de votre écran", {
                duration: 8000
            })
    }, [])

    const handleStart = () => {
        setStart(p => !p)
        if (!start) document.documentElement.requestFullscreen()
        else document.exitFullscreen()
    }

    return <>
        {start && <QuizBox />}
        <Button
            className={clsx("absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2", start ? "top-8" : "top-1/2")}
            variant={start ? "destructive" : "default"}
            onClick={handleStart}
        >
            {start ? "Stoppez" : "Commencez"}
        </Button>
        <Button size="icon" className="fixed top-2 right-2 cursor-pointer" onClick={toggle}>
            {!isDarkMode ? <Moon className="shrink-0"/> : <Sun className="shrink-0" />}

        </Button>
        <Toaster position="top-center" />
    </>
}

export default App;