import { useState } from "react"

const App = () => {
    const [text, setText] = useState("")
    const [notes, setNotes] = useState([])

    const addNote = () => {
        if (!text.trim()) return
        setNotes([...notes, {id: Date.now(), text: text}]);
        setText("")
    }
  return (
    <div>
        <h1 className="text-4xl font-bold flex flex-col mb-4">Notepad</h1>
    </div>
  )
}

export default App