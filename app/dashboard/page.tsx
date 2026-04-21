"use client";

import { useEffect, useState } from "react";
import { getTodos, saveTodos } from "@/services/todo";
import ThemeToggle from "@/components/ThemeToggle";

export default function Dashboard() {
  const [todos, setTodos] = useState<any[]>([]);
  const [text, setText] = useState("");

  useEffect(() => {
    setTodos(getTodos());
  }, []);

  const addTodo = () => {
    const newTodos = [...todos, { id: Date.now(), text }];
    setTodos(newTodos);
    saveTodos(newTodos);
    setText("");
  };

  const deleteTodo = (id: number) => {
    const newTodos = todos.filter(t => t.id !== id);
    setTodos(newTodos);
    saveTodos(newTodos);
  };

  const updateTodo = (id: number, newText: string) => {
    const newTodos = todos.map(t =>
      t.id === id ? { ...t, text: newText } : t
    );
    setTodos(newTodos);
    saveTodos(newTodos);
  };

  return (
    <div className="p-6">
      <ThemeToggle />

      <h1 className="text-2xl mb-4">To-Do List</h1>

      <div className="flex gap-2 mb-4">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="border p-2 flex-1"
        />
        <button onClick={addTodo} className="bg-green-500 text-white px-4">
          Add
        </button>
      </div>

      {todos.map((todo) => (
        <div key={todo.id} className="flex gap-2 mb-2">
          <input
            value={todo.text}
            onChange={(e) => updateTodo(todo.id, e.target.value)}
            className="border p-2 flex-1"
          />
          <button
            onClick={() => deleteTodo(todo.id)}
            className="bg-red-500 text-white px-3"
          >
            X
          </button>
        </div>
      ))}
    </div>
  );
}