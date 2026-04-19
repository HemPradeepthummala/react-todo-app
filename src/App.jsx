import "../public/styles/App.css";

const todo = {
  id: 1,
  title: "Read TinTin",
  tasks: [
    { id: 1, title: "The Blue Lotus" },
    { id: 2, title: "Crab with golden claws" },
  ],
};

const RenderTasks = ({ tasks }) => {
  return (
    <ul>
      {tasks.map((task) => <li key={task.id}>{task.title}</li>)}
    </ul>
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
