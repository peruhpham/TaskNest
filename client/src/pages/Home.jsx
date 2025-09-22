import { useEffect, useState } from 'react';
import API from '../utils/api';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';

export default function Home() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    API.get('/').then((res) => setTasks(res.data));
  }, []);

  const handleAdd = (newTask) => {
    setTasks([newTask, ...tasks]);
  };

  return (
    <div className="max-w-xl mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">📋 TaskNest</h1>
      <TaskForm onAdd={handleAdd} />
      <TaskList tasks={tasks} setTasks={setTasks} />
    </div>
  );
}
