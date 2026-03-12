// import { defineStore } from "pinia";

// export const useTodoStore = defineStore("todo", {
//   state: () => ({
//     todos: [],
//   }),
//   getters: {
//     countTodos: (state) => state.todos.length,
//   },
//   actions: {
//     async fetchTodos() {
//       await new Promise((resolve) => {
//         setTimeout(() => {
//           resolve([
//             {
//               id: 1,
//               name: "Clean house",
//               description: "cleaning house in detail .....",
//               createdAt: "2024-15-07 07:50:00",
//               completedAt: null,
//             },
//             {
//               id: 2,
//               name: "Do homework",
//               description: "Instruction on doing homework ....",
//               createdAt: "2024-05-07 08:00:00",
//               completedAt: "2024-05-07 08:10:00",
//             },
//           ]);
//         }, 1000);
//       }).then((todos) => (this.todos = todos));
//     },
//     toggleStatus(id) {
//       const foundIndex = this.todos.findIndex((t) => t.id == id);
//       if (foundIndex >= 0) {
//         if (this.todos[foundIndex].completedAt != null) {
//           this.todos[foundIndex].completedAt = null;
//         } else {
//           this.todos[foundIndex].completedAt = new Date().toISOString();
//         }
//       }
//     },
//     addTodo(todo) {
//       this.todos.push({
//         id: this.todos.length + 1,
//         name: todo,
//         description: "description",
//         createdAt: new Date().toISOString(),
//         completedAt: null,
//       });
//       this.todos = JSON.parse(JSON.stringify(this.todos));
//     },
//     clearAll() {
//       this.todos = [];
//     },
//   },
// });


import { defineStore } from "pinia";
import axios from "axios";

const API_URL = "http://localhost:3100/tasks";

export const useTodoStore = defineStore("todo", {
  state: () => ({
    todos: [],
  }),

  getters: {
    countTodos: (state) => state.todos.length,
  },

  actions: {
    async fetchTodos() {
      try {
        const res = await axios.get(API_URL);
        this.todos = res.data;
      } catch (error) {
        console.error("Failed to fetch todos:", error);
      }
    },

    async toggleStatus(id) {
      try {
        const todo = this.todos.find(t => t.id === id);
        if (!todo) return;

        // Use the correct endpoint based on current status
        const endpoint = todo.completedAt !== null 
          ? `${API_URL}/${id}/pending`  // mark as pending
          : `${API_URL}/${id}/done`;     // mark as done

        await axios.patch(endpoint, {});

        // Toggle the status locally
        todo.completedAt = todo.completedAt !== null 
          ? null 
          : new Date().toISOString();
      } catch (error) {
        console.error("Failed to toggle status:", error);
      }
    },

    async addTodo(todoName) {
      try {
        const res = await axios.post(API_URL, {
          name: todoName,
          description: "description",
          completedAt: null,
        });

        this.todos.push(res.data);
      } catch (error) {
        console.error("Failed to add todo:", error);
      }
    },

    async deleteTodo(id) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        this.todos = this.todos.filter(t => t.id !== id);
      } catch (error) {
        console.error("Failed to delete todo:", error);
      }
    },

    async clearAll() {
      try {
        // delete all todos on server
        await Promise.all(
          this.todos.map(t => axios.delete(`${API_URL}/${t.id}`))
        );

        // clear local state
        this.todos = [];
      } catch (error) {
        console.error("Failed to clear todos:", error);
      }
    },
  },
});
