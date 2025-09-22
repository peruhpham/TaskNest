import API from '../utils/api';

export default function TaskList({ tasks, setTasks }) {
  const handleDelete = async (id) => {
    await API.delete(`/${id}`);
    setTasks(tasks.filter((t) => t._id !== id));
  };

  const toggleComplete = async (task) => {
    const res = await API.put(`/${task._id}`, {
      completed: !task.completed,
    });
    setTasks(tasks.map((t) => (t._id === task._id ? res.data : t)));
  };

  return (
    <ul className="space-y-2">
      {tasks.map((task) => (
        <li key={task._id} className="flex justify-between items-center border p-2">
          <span
            className={`flex-1 ${task.completed ? 'line-through text-gray-500' : ''}`}
            onClick={() => toggleComplete(task)}
          >
            {task.title}
          </span>
          <button onClick={() => handleDelete(task._id)} className="text-red-500">Xóa</button>
        </li>
      ))}
    </ul>
  );
}
