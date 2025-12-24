const TodoFilter = ({ filter, filterTodo }) => {
  
  return (
    <div className="flex items-center gap-4 mt-4">
      <label className="flex items-center gap-1 cursor-pointer">
        <input
          name="filter"
          value="all"
          type="radio"
          checked={filter === "all"}
          onChange={filterTodo}
          className="w-4 h-4 accent-blue-500"
        />
        <span className="text-gray-700">All</span>
      </label>
      <label className="flex items-center gap-1 cursor-pointer">
        <input
          name="filter"
          value="completed"
          type="radio"
          checked={filter === "completed"}
          onChange={filterTodo}
          className="w-4 h-4 accent-blue-500"
        />
         <span className="text-gray-700">Completed</span>
      </label>
      <label className="flex items-center gap-1 cursor-pointer">
        <input
          name="filter"
          value="not_completed"
          type="radio"
          checked={filter === "not_completed"}
          onChange={filterTodo}
          className="w-4 h-4 accent-blue-500"
        />
        <span className="text-gray-700">Not Completed</span>
      </label>
    </div>
  );
};

export default TodoFilter;
