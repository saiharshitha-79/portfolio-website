import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const AdminDashboard = () => {
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);
  const [certifications, setCertifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const token = localStorage.getItem('adminToken');

  const [newProject, setNewProject] = useState({
    title: '', description: '', image: '', technologies: '', githubLink: '', liveDemoLink: ''
  });
  const [newCert, setNewCert] = useState({
    title: '', issuer: '', date: '', url: ''
  });

  useEffect(() => {
    if (!token) {
      navigate('/admin');
      return;
    }
    fetchData();
  }, [token, navigate]);

  const fetchData = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const [projRes, msgRes, certRes] = await Promise.all([
        axios.get(`${API_URL}/api/projects`),
        axios.get(`${API_URL}/api/contact`, config),
        axios.get(`${API_URL}/api/certifications`)
      ]);
      setProjects(projRes.data);
      setMessages(msgRes.data);
      setCertifications(certRes.data);
    } catch (err) {
      toast.error('Session expired or error fetching data');
      localStorage.removeItem('adminToken');
      navigate('/admin');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin');
  };

  const handleAddProject = async (e) => {
    e.preventDefault();
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const payload = { ...newProject, technologies: newProject.technologies.split(',').map(t => t.trim()) };
      await axios.post(`${API_URL}/api/projects`, payload, config);
      toast.success('Project added');
      setNewProject({ title: '', description: '', image: '', technologies: '', githubLink: '', liveDemoLink: '' });
      fetchData();
    } catch (err) {
      toast.error('Error adding project');
    }
  };

  const handleDeleteProject = async (id) => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.delete(`${API_URL}/api/projects/${id}`, config);
      toast.success('Project deleted');
      fetchData();
    } catch (err) {
      toast.error('Error deleting project');
    }
  };

  const handleAddCert = async (e) => {
    e.preventDefault();
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.post(`${API_URL}/api/certifications`, newCert, config);
      toast.success('Certification added');
      setNewCert({ title: '', issuer: '', date: '', url: '' });
      fetchData();
    } catch (err) {
      toast.error('Error adding certification');
    }
  };

  const handleDeleteCert = async (id) => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.delete(`${API_URL}/api/certifications/${id}`, config);
      toast.success('Certification deleted');
      fetchData();
    } catch (err) {
      toast.error('Error deleting certification');
    }
  };

  if (loading) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white p-8">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="flex justify-between items-center bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm">
          <h1 className="text-3xl font-bold text-blue-600">Admin Dashboard</h1>
          <div className="flex gap-4">
            <button onClick={() => navigate('/')} className="px-4 py-2 border rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">View Site</button>
            <button onClick={handleLogout} className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">Logout</button>
          </div>
        </div>

        {/* Add Project Section */}
        <section className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm">
          <h2 className="text-2xl font-bold mb-4">Add New Project</h2>
          <form onSubmit={handleAddProject} className="grid md:grid-cols-2 gap-4">
            <input type="text" placeholder="Title" value={newProject.title} onChange={(e) => setNewProject({...newProject, title: e.target.value})} required className="p-2 border rounded" />
            <input type="text" placeholder="Image URL" value={newProject.image} onChange={(e) => setNewProject({...newProject, image: e.target.value})} required className="p-2 border rounded" />
            <textarea placeholder="Description" value={newProject.description} onChange={(e) => setNewProject({...newProject, description: e.target.value})} required className="p-2 border rounded md:col-span-2" />
            <input type="text" placeholder="Technologies (comma separated)" value={newProject.technologies} onChange={(e) => setNewProject({...newProject, technologies: e.target.value})} required className="p-2 border rounded md:col-span-2" />
            <input type="text" placeholder="GitHub Link" value={newProject.githubLink} onChange={(e) => setNewProject({...newProject, githubLink: e.target.value})} required className="p-2 border rounded" />
            <input type="text" placeholder="Live Demo Link (optional)" value={newProject.liveDemoLink} onChange={(e) => setNewProject({...newProject, liveDemoLink: e.target.value})} className="p-2 border rounded" />
            <button type="submit" className="md:col-span-2 bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Add Project</button>
          </form>
        </section>

        {/* Projects List */}
        <section className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm">
          <h2 className="text-2xl font-bold mb-4">Manage Projects</h2>
          <div className="space-y-4">
            {projects.map(p => (
              <div key={p._id} className="flex justify-between items-center p-4 border dark:border-gray-700 rounded">
                <div>
                  <h3 className="font-bold">{p.title}</h3>
                  <p className="text-sm text-gray-500">{p.technologies.join(', ')}</p>
                </div>
                <button onClick={() => handleDeleteProject(p._id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">Delete</button>
              </div>
            ))}
          </div>
        </section>

        {/* Add Certification Section */}
        <section className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm">
          <h2 className="text-2xl font-bold mb-4">Add New Certification</h2>
          <form onSubmit={handleAddCert} className="grid md:grid-cols-2 gap-4">
            <input type="text" placeholder="Title" value={newCert.title} onChange={(e) => setNewCert({...newCert, title: e.target.value})} required className="p-2 border rounded" />
            <input type="text" placeholder="Issuer" value={newCert.issuer} onChange={(e) => setNewCert({...newCert, issuer: e.target.value})} required className="p-2 border rounded" />
            <input type="text" placeholder="Date (e.g., Aug 2023)" value={newCert.date} onChange={(e) => setNewCert({...newCert, date: e.target.value})} required className="p-2 border rounded" />
            <input type="text" placeholder="Credential URL (optional)" value={newCert.url} onChange={(e) => setNewCert({...newCert, url: e.target.value})} className="p-2 border rounded" />
            <button type="submit" className="md:col-span-2 bg-purple-600 text-white p-2 rounded hover:bg-purple-700">Add Certification</button>
          </form>
        </section>

        {/* Certifications List */}
        <section className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm">
          <h2 className="text-2xl font-bold mb-4">Manage Certifications</h2>
          <div className="space-y-4">
            {certifications.map(c => (
              <div key={c._id} className="flex justify-between items-center p-4 border dark:border-gray-700 rounded">
                <div>
                  <h3 className="font-bold">{c.title}</h3>
                  <p className="text-sm text-gray-500">{c.issuer} - {c.date}</p>
                </div>
                <button onClick={() => handleDeleteCert(c._id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">Delete</button>
              </div>
            ))}
          </div>
        </section>

        {/* Messages List */}
        <section className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm">
          <h2 className="text-2xl font-bold mb-4">Contact Messages</h2>
          <div className="space-y-4">
            {messages.length === 0 ? <p>No messages yet.</p> : messages.map(m => (
              <div key={m._id} className="p-4 border dark:border-gray-700 rounded">
                <div className="flex justify-between mb-2">
                  <h3 className="font-bold">{m.name} ({m.email})</h3>
                  <span className="text-sm text-gray-500">{new Date(m.createdAt).toLocaleString()}</span>
                </div>
                <p className="whitespace-pre-wrap">{m.message}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminDashboard;
