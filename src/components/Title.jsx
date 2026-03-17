import { LuNotebookPen } from "react-icons/lu";

export default function Title() {
return (
    <div className="flex items-center gap-4">
        <h1 className="text-3xl font-bold">Todo List</h1>
        <LuNotebookPen />
    </div>
)
}
