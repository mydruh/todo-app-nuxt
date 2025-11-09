<template>
  <div class="p-6 max-w-2xl mx-auto h-[100vh]">
    <div class="flex justify-between items-center mb-4">
      <input
        v-model="note.title"
        class="border-b text-xl font-semibold w-full"
        placeholder="Название заметки"
      />
    </div>

    <ul>
      <li v-for="todo in note.todos" :key="todo.id" class="flex items-center gap-2 my-2" style="margin: 20px 10px;">
        <input type="checkbox" v-model="todo.done" />
        <input
          v-model="todo.text"
          class="border-b flex-1"
          placeholder="Текст задачи"
        />
        <button @click="removeTodo(todo.id)" class="text-red-500">✖</button>
      </li>
    </ul>

    <div class="mt-4 space-x-2">
      <button @click="addTodo" class="bg-gray-200 px-3 py-1 rounded">+ Добавить пункт</button>
    </div>

    <div class="flex justify-between mt-6" style="flex-direction: column; gap: 10px;">
      <button @click="save" class="bg-blue-500 text-white px-4 py-2 rounded"> Сохранить</button>
      <div class="space-x-2 flex justify-between">
        <button @click="cancel" class="bg-yellow-400 px-4 py-2 rounded" style="width: 50%;"> Отменить ред.</button>
        <button @click="removeNote" class="bg-red-500 text-white px-4 py-2 rounded" style="width: 50%;"> Удалить</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, watch, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useNotes } from '~/composables/useNotes'

const route = useRoute()
const router = useRouter()
const { notes, getNote, deleteNote, saveNote } = useNotes()

const originalNote = getNote(route.params.id)
if (!originalNote) {
  router.push('/')
  throw new Error('Note not found')
}

const note = reactive({
  ...JSON.parse(JSON.stringify(originalNote)),
  todos: originalNote.todos || []
})

const history = ref([JSON.stringify(note)])
const index = ref(0)

const addTodo = () => {
  if (!Array.isArray(note.todos)) {
    note.todos = []
  }
  note.todos.push({ id: Date.now().toString(), text: '', done: false })
}

const removeTodo = (id) => {
  note.todos = note.todos.filter(t => t.id !== id)
}

const save = async () => {
  try {
    const noteToSave = JSON.parse(JSON.stringify(note))
    await saveNote(noteToSave)
    const idx = notes.value.findIndex(n => n.id === note.id)
    if (idx !== -1) {
      notes.value[idx] = noteToSave
    }
    alert('Изменения сохранены!')
    router.push('/')
  } catch (error) {
    console.error('Error saving note:', error)
    alert('Ошибка при сохранении. Попробуйте еще раз.')
  }
}

const cancel = () => {
  if (confirm('Отменить редактирование без сохранения?')) router.push('/')
}

const removeNote = () => {
  if (confirm('Удалить заметку?')) {
    deleteNote(note.id)
    router.push('/')
  }
}

// Undo / Redo
watch(note, (newVal) => {
  history.value = history.value.slice(0, index.value + 1)
  history.value.push(JSON.stringify(newVal))
  index.value++
}, { deep: true })

const undo = () => {
  if (index.value > 0) {
    index.value--
    Object.assign(note, JSON.parse(history.value[index.value]))
  }
}
const redo = () => {
  if (index.value < history.value.length - 1) {
    index.value++
    Object.assign(note, JSON.parse(history.value[index.value]))
  }
}
</script>
