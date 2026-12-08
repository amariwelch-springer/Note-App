import React, { useState, useEffect } from "react";

interface Note {
  id: number
  text: string
}

interface ListNotesProps {
  notes: Note[]
  setMyNotes: React.Dispatch<React.SetStateAction<Note[]>>
}

const ListNotes = ({ notes, setMyNotes }: ListNotesProps) => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");
  const [, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setTick((t) => t + 1), 30000)
    return () => clearInterval(interval);
  }, [])

  const getTimeAgo = (timestamp: number) => {
    const seconds = Math.floor((Date.now() - timestamp) / 1000)
    if (seconds < 60) return "added just now"
    const minutes = Math.floor(seconds / 60)
    if (minutes < 60) return `added ${minutes} min ago`
    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `added ${hours} hr ago`
    const days = Math.floor(hours / 24)
    return `added ${days}d ago`
  }

  const startEditing = (note: Note) => {
    setEditingId(note.id)
    setEditText(note.text)
  }

  const saveEdit = (id: number) => {
    if (!editText.trim()) return
    setMyNotes(
      notes.map((note) =>
        note.id === id ? { ...note, text: editText } : note
      )
    )
    setEditingId(null)
  }

  const deleteNote = (id: number) => {
    setMyNotes(notes.filter((note) => note.id !== id))
  }

  return (
    <ul className="w-full max-w-md mx-auto mt-6 flex flex-col gap-3">
      {notes.map((note) => (
        <li
          key={note.id}
          className="flex items-center justify-between bg-white px-4 py-3 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition"
        >
          {editingId === note.id ? (
            <div className="flex flex-1 items-center gap-2 mr-2">
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") saveEdit(note.id);
                  if (e.key === "Escape") setEditingId(null);
                }}
                autoFocus
                className="flex-1 border border-blue-400 rounded px-2 py-1 text-gray-800 focus:outline-none"
              />
              <button
                onClick={() => saveEdit(note.id)}
                className="bg-green-500 hover:bg-green-600 text-white text-sm px-2.5 py-1 rounded cursor-pointer"
              >
                Save
              </button>
            </div>
          ) : (
            <div
              onClick={() => startEditing(note)}
              className="flex flex-col text-left cursor-pointer flex-1 pr-3"
              title="Click to edit"
            >
              <span className="text-gray-800 font-medium break-all">
                {note.text}
              </span>
              <span className="text-xs text-gray-400 mt-0.5">
                {getTimeAgo(note.id)}
              </span>
            </div>
          )}

          <button
            onClick={() => deleteNote(note.id)}
            className="text-gray-400 hover:text-red-500 transition p-1 cursor-pointer"
            title="Delete note"
          >
            <svg
              xmlns="http://w3.org"
              viewBox="0 0 448 512"
              className="w-4 h-4 fill-current"
            >
              <path d="M135.2 17.7C140.6 6.8 151.7 0 163.8 0L284.2 0c12.1 0 23.2 6.8 28.6 17.7L320 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l96 0 7.2-14.3zM32 128l384 0 0 320c0 35.3-28.7 64-64 64L96 512c-35.3 0-64-28.7-64-64l0-320zm96 64c-8.8 0-16 7.2-16 16l0 224c0 8.8 7.2 16 16 16s16-7.2 16-16l0-224c0-8.8-7.2-16-16-16zm96 0c-8.8 0-16 7.2-16 16l0 224c0 8.8 7.2 16 16 16s16-7.2 16-16l0-224c0-8.8-7.2-16-16-16zm96 0c-8.8 0-16 7.2-16 16l0 224c0 8.8 7.2 16 16 16s16-7.2 16-16l0-224c0-8.8-7.2-16-16-16z" />
            </svg>
          </button>
        </li>
      ))}
    </ul>
  )
}

export default ListNotes