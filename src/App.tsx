import { useState } from "react"

const App = () => {
    const [text, setText] = useState("")
    const [notes, setNotes] = useState([])

    const addNote = () => {
        if (!text.trim()) return
        setNotes([...notes, {id: Date.now(), text: text}]);
        setText("")
    }
    const deleteNote = (id) =>{
        setNotes(notes.filter((note) => note.id !==id))
    }
  return (
    <div>
        <h1 className="text-4xl font-bold flex flex-col mb-4">Notepad</h1>
        <ul>
            {notes.map((note) => (
                <li key={note.id}>{note.text}</li>
            ))}
        </ul>
    </div>
  )
}

export default App