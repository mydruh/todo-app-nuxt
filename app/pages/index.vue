<template>
  <div class="p-6 max-w-3xl mx-auto h-[100vh]">
    <h1 class="text-2xl font-bold mb-4">Мои задачи</h1>

    <div class="flex justify-between mb-4">
      <button @click="newNote" class="bg-green-500 text-white px-4 py-2 rounded">
        + Создать задачу
      </button>
    </div>

    <h1 class="text-2xl font-bold mb-4" v-if="notes.length === 0" style="text-align: center; margin-top: 50px;">Задачи отсутствуют</h1>

    <div class="space-y-4">
      <NoteCard
        v-for="note in notes"
        :key="note.id"
        :note="note"
        @edit="goEdit(note.id)"
        @delete="confirmDelete(note.id)"
      />
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useNotes } from '~/composables/useNotes'
import NoteCard from '~/components/NoteCard.vue'

const router = useRouter()
const { notes, createNote, deleteNote } = useNotes()

const newNote = () => {
  const id = createNote()
  router.push(`/note/${id}`)
}

const goEdit = (id) => router.push(`/note/${id}`)

const confirmDelete = (id) => {
  if (confirm('Удалить заметку?')) deleteNote(id)
}
</script>
