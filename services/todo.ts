export const getTodos = () => {
  return JSON.parse(localStorage.getItem("todos") || "[]");
};

export const saveTodos = (todos: any[]) => {
  localStorage.setItem("todos", JSON.stringify(todos));
};