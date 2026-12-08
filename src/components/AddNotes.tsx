import { useState } from "react"

const AddNote = ({notes, setMyNotes}) => {
  const [NewNote, setNewNote] = useState("")
    const handleAddNote= () => {
        if (!NewNote.trim()) return
        setMyNotes([
            ...notes,
            {
                id: Date.now(),
                text: NewNote
            }
        ])
        setNewNote("")
    }
  return (
    <div>
        <div className="w-full max-w-md mx-auto flex gap-2">
            <input 
            type="text"
            value={NewNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder= "Write something..." 
            className="flex-1 bg-white border border-gray-300 rounded-lg px-4 py-2.5 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"/>
            <button onClick={handleAddNote} className="bg-blue-500 hover:bg-blue-600 text-white font-medium px-5 py-2.5 rounded-lg shadow-sm transition cursor-pointer">
                 Add Note
            </button>
        </div>
    </div>
  )
}

export default AddNote