<template>
  <div class="flex items-center gap-2 p-2 border-b">
    <input 
      type="checkbox" 
      :checked="todo.completed" 
      @change="toggleComplete"
      class="w-4 h-4"
    >
    <input 
      type="text" 
      v-model="todo.text" 
      @change="updateTodo"
      class="flex-1 bg-transparent outline-none"
      :class="{ 'line-through': todo.completed }"
    >
    <button 
      @click="$emit('delete')" 
      class="text-red-500 hover:text-red-700"
    >
      ✕
    </button>
  </div>
</template>

<script setup>
defineProps({
  todo: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update', 'delete'])

const toggleComplete = () => {
  emit('update', {
    ...props.todo,
    completed: !props.todo.completed
  })
}

const updateTodo = () => {
  emit('update', props.todo)
}
</script>
