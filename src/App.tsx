import { useState } from "react"
import AddNote from "./components/AddNotes";
import ListNotes from "./components/ListNotes";
type Note ={
    id: number;
    text: string;
}

const App = () => {
    // const [text, setText] = useState("");
    const [notes, setNotes] = useState<Note[]>([]);

    // const addNote = () => {
    //     if (!text.trim()) return
    //     setNotes([...notes, {id: Date.now(), text: text}]);
    //     setText("")
    // }
   
  return (
    <div className="flex flex-col items-center text center p-6">
        <h1 className="text-4xl font-bold mb-4">Notepad</h1>
      <AddNote notes={notes} setMyNotes={setNotes} />
        <ListNotes notes={notes} setMyNotes={setNotes} />
    </div>
  )
}

export default App