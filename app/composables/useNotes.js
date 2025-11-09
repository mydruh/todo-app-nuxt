import { ref, onMounted, onUnmounted } from 'vue'

let db = null
const notes = ref([])

export function useNotes() {
  const openDB = async () => {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open('todoAppDB', 1)

      request.onupgradeneeded = (event) => {
        const db = event.target.result
        if (!db.objectStoreNames.contains('notes')) {
          db.createObjectStore('notes', { keyPath: 'id' })
        }
      }

      request.onsuccess = (event) => resolve(event.target.result)
      request.onerror = (event) => reject(event.target.error)
    })
  }

  const loadNotes = async () => {
    db = db || (await openDB())
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(['notes'], 'readonly')
      const store = transaction.objectStore('notes')
      const request = store.getAll()

      request.onsuccess = (e) => {
        notes.value = e.target.result || []
        resolve(notes.value)
      }
      request.onerror = (e) => reject(e.target.error)
    })
  }

  const saveNote = async (note) => {
    db = db || (await openDB())
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(['notes'], 'readwrite')
      const store = transaction.objectStore('notes')
      const request = store.put(note)
      request.onsuccess = () => resolve()
      request.onerror = (e) => reject(e.target.error)
    })
  }

  const deleteNote = async (id) => {
    db = db || (await openDB())
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(['notes'], 'readwrite')
      const store = transaction.objectStore('notes')
      const request = store.delete(id)
      request.onsuccess = () => {
        notes.value = notes.value.filter(n => n.id !== id)
        resolve()
      }
      request.onerror = (e) => reject(e.target.error)
    })
  }

  const createNote = async () => {
    const id = Date.now().toString()
    const newNote = { id, title: 'Новая заметка', todos: [] }
    await saveNote(newNote)
    notes.value.push(newNote)
    return id
  }

  const getNote = (id) => notes.value.find(n => n.id === id)

  const closeDB = () => {
    if (db) {
      db.close()
      db = null
    }
  }

  onMounted(async () => {
    try {
      await loadNotes()
    } catch (error) {
      console.error('Failed to load notes:', error)
    }
  })

  onUnmounted(() => {
    closeDB()
  })

  return {
    notes,
    createNote,
    getNote,
    deleteNote,
    saveNote,
    loadNotes,
  }
}
