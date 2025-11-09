<template>
  <div class="border p-4 rounded shadow" style="background: white;">
    <div class="flex justify-between items-center">
      <h2 class="font-semibold text-lg">{{ note.title }}</h2>
      <div class="space-x-2">
        <button @click="$emit('edit')" class="bg-blue-600 text-white px-4 py-2 rounded">Изменить</button>
        <button @click="$emit('delete')" class="bg-red-600 text-white px-4 py-2 rounded">Удалить</button>
      </div>
    </div>
    <ul class="mt-2 text-gray-700">
      <li v-for="todo in note.todos.slice(0, 3)" :key="todo.id">
        - {{ todo.text }} <span v-if="todo.done" class="text-green-500">(✓)</span>
      </li>
      <li v-if="note.todos.length > 3">...</li>
    </ul>
  </div>
</template>

<script setup>
defineProps({ note: Object })
</script>
