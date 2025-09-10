type Action = "add" | "remove"
export const toggleTheme = (action: Action) => {
    document.body.classList[action]("dark")
}