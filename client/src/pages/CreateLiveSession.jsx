import { useEffect, useState } from 'react';
import axios from 'axios';

const CreateLiveSession = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [scheduledAt, setScheduledAt] = useState('');
  const [status, setStatus] = useState('');
  const [joinLink, setJoinLink] = useState(''); // ✅ Add this line
  const [duration, setDuration] = useState(60);
  const [courses, setCourses] = useState([]);
  const [courseId, setCourseId] = useState('');

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('http://localhost:4000/api/instructor/courses', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          const list = data.courses || data || [];
          setCourses(list);
          if (list.length > 0) setCourseId(list[0]._id);
        }
      } catch (e) {}
    };
    fetchCourses();
  }, []);

  const handleCreateSession = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(
        'http://localhost:4000/api/live-sessions',
        {
          title,
          description,
          scheduledAt,
          courseId,
          duration: Number(duration) || 60,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const room = res?.data?.roomName || title;
      setJoinLink(`http://localhost:3000/join/${room}/Alice`);
      setStatus(`✅ Session "${title}" created successfully`);

      setTitle('');
      setDescription('');
      setScheduledAt('');
      setDuration(60);
    } catch (err) {
      console.error(err);
      setStatus('❌ Failed to create session or room');
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Create Live Session</h2>

      <input
        type="text"
        placeholder="Session Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full p-2 mb-2 border rounded"
      />
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full p-2 mb-2 border rounded"
      />
      <select
        value={courseId}
        onChange={(e) => setCourseId(e.target.value)}
        className="w-full p-2 mb-2 border rounded"
      >
        {courses.map((c) => (
          <option key={c._id} value={c._id}>{c.name || c.title}</option>
        ))}
      </select>
      <input
        type="datetime-local"
        value={scheduledAt}
        onChange={(e) => setScheduledAt(e.target.value)}
        className="w-full p-2 mb-2 border rounded"
      />
      <input
        type="number"
        min="1"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
        className="w-full p-2 mb-2 border rounded"
        placeholder="Duration (minutes)"
      />

      <button
        onClick={handleCreateSession}
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        Create Session
      </button>

      {status && <p className="mt-4 text-sm text-gray-700">{status}</p>}
      {joinLink && (
        <p className="mt-2 text-sm">
          👉 Share with students:<br />
          <a href={joinLink} className="text-blue-600 underline" target="_blank" rel="noreferrer">
            {joinLink}
          </a>
        </p>
      )}
    </div>
  );
};

export default CreateLiveSession;
