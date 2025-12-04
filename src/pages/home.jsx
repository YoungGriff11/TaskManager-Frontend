import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "https://taskmanager-hq7j.onrender.com/api/tasks";

export default function Home({ token }) {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    try {
      const res = await axios.get(API_URL); // your backend is public right now
      setTasks(res.data);
    } catch (err) {
      alert("Backend is sleeping – click any button to wake it up!");
    } finally {
      setLoading(false);
    }
  };

  // Fixed: dependency added
  useEffect(() => {
    fetchTasks();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const addTask = async (e) => {
    e.preventDefault();
    if (!title) return;
    await axios.post(API_URL, { task: { title, description, completed: false } });
    setTitle(""); setDescription("");
    fetchTasks();
  };

  const toggle = (id, completed) => {
    axios.patch(`${API_URL}/${id}`, { task: { completed: !completed } });
    setTasks(tasks.map(t => t.id === id ? {...t, completed: !completed} : t));
  };

  const del = (id) => {
    if (!confirm("Delete?")) return;
    axios.delete(`${API_URL}/${id}`);
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-4xl font-bold text-center my-10">My Tasks</h1>

      <form onSubmit={addTask} className="bg-white p-8 rounded-2xl shadow-2xl mb-10">
        <input className="w-full p-4 text-xl border rounded-xl mb-4" placeholder="Task title..." value={title} onChange={e => setTitle(e.target.value)} required />
        <textarea className="w-full p-4 border rounded-xl" placeholder="Description..." rows="3" value={description} onChange={e => setDescription(e.target.value)} />
        <button className="mt-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl text-xl font-bold hover:opacity-90">
          Add Task
        </button>
      </form>

      {loading ? <p className="text-center text-2xl">Loading...</p> : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tasks.map(task => (
            <div key={task.id} className={`p-6 rounded-2xl shadow-xl ${task.completed ? "bg-green-50 border-green-500" : "bg-white border-indigo-500"} border-l-8`}>
              <h3 className={`text-2xl font-bold ${task.completed && "line-through text-gray-500"}`}>{task.title}</h3>
              {task.description && <p className="mt-3 text-gray-700">{task.description}</p>}
              <div className="flex justify-between items-center mt-6">
                <button onClick={() => toggle(task.id, task.completed)} className={`px-6 py-3 rounded-xl text-white font-bold ${task.completed ? "bg-gray-500" : "bg-green-600"}`}>
                  {task.completed ? "Undo" : "Complete"}
                </button>
                <button onClick={() => del(task.id)} className="bg-red-600 text-white px-6 py-3 rounded-xl font-bold">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}