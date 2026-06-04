<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref, computed } from 'vue'
import { useTodoStore } from '@/stores/todo.store'

const todoStore = useTodoStore()
const title = ref('')
const activeTab = ref<'all' | 'active' | 'done'>('all')
let stopRealtime: null | (() => void) = null

onMounted(async () => {
  await todoStore.fetchTodos()
  stopRealtime = todoStore.startRealtime()
})

onBeforeUnmount(() => stopRealtime?.())

function onAdd() {
  todoStore.addTodo(title.value)
  title.value = ''
}

const filteredTodos = computed(() => {
  if (activeTab.value === 'active') return todoStore.todos.filter(t => !t.is_done)
  if (activeTab.value === 'done') return todoStore.todos.filter(t => t.is_done)
  return todoStore.todos
})
</script>

<template>
  <div style="max-width: 500px; margin: 40px auto; font-family: sans-serif;">
    <h1>Todo App</h1>

    <div style="display: flex; gap: 8px; margin-bottom: 16px;">
      <input v-model="title" placeholder="Add a todo..." @keyup.enter="onAdd"
        style="flex: 1; padding: 8px;" />
      <button @click="onAdd" style="padding: 8px 16px;">Add</button>
    </div>

    <!-- Tabs -->
    <div style="display: flex; gap: 8px; margin-bottom: 16px;">
      <button @click="activeTab = 'all'"
        :style="{ padding: '6px 16px', fontWeight: activeTab === 'all' ? 'bold' : 'normal' }">
        All
      </button>
      <button @click="activeTab = 'active'"
        :style="{ padding: '6px 16px', fontWeight: activeTab === 'active' ? 'bold' : 'normal' }">
        Active
      </button>
      <button @click="activeTab = 'done'"
        :style="{ padding: '6px 16px', fontWeight: activeTab === 'done' ? 'bold' : 'normal' }">
        Done
      </button>
    </div>

    <p v-if="todoStore.loading">Loading...</p>
    <p v-if="todoStore.error" style="color: red;">{{ todoStore.error }}</p>

    <ul style="list-style: none; padding: 0;">
      <li v-for="todo in filteredTodos" :key="todo.id"
        style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
        <input type="checkbox" :checked="todo.is_done" @change="todoStore.toggleTodo(todo)" />
        <span :style="{ textDecoration: todo.is_done ? 'line-through' : 'none', flex: 1 }">
          {{ todo.title }}
        </span>
        <button @click="todoStore.deleteTodo(todo.id)" style="color: red;">Delete</button>
      </li>
    </ul>

    <p v-if="filteredTodos.length === 0" style="color: gray;">No todos here!</p>
  </div>
</template>