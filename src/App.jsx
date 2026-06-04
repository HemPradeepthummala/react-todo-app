import "../public/styles/App.css";

const todo = {
  id: 1,
  title: "Read TinTin",
  tasks: [
    { id: 1, title: "The Blue Lotus" },
    { id: 2, title: "Crab with golden claws" },
  ],
};

const RenderOptions = ({ options }) => {
  return (
    <div className="options">
      {options.map((option) => (
        <button
          key={option.id}
          className="option-button"
          onClick={option.onClick}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};

const RenderTask = ({ task }) => {
 
  return (
    <div className="task">
      <input type="checkbox" id={`task-${task.id}`} />
      <label htmlFor={`task-${task.id}`} className="task-title">
        {task.title}
      </label>
      <RenderOptions options={options} />
    </div>
  );
};

const RenderTasks = ({ tasks }) => {
  return (
    <div className="tasks">
      {tasks.map((task) => <RenderTask key={task.id} task={task} />)}
    </div>
  );
};

const RenderTodo = ({ todo }) => {
  return (
    <div>
      <h1 className="todo-title">{todo.title}</h1>
      <RenderTasks tasks={todo.tasks} />
    </div>
  );
};

const App = () => <RenderTodo todo={todo} />;

export default App;
