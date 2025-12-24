import TodoItem from "./todo-item";

const TodoList = ({ todos, deleteTodo, toggleTodo, filterTodos }) => {
  const renderItem = () => {
    return filterTodos.map((todo) => {
      return (
        <TodoItem
          key={todo.id}
          todo={todo}
          deleteTodo={deleteTodo}
          toggleTodo={toggleTodo}
        />
      );
    });
  };
  return (
    <div className="mt-4">
      <h2 className="text-lg font-semibold text-gray-700 mb-3">Todo List</h2>
      {todos.length === 0 ? (
        <p className="text-sm text-gray-400 text-center">No todos yet ✨</p>
      ) : (
        <div className="space-y-2">{renderItem()}</div>
      )}
    </div>
  );
};

export default TodoList;
