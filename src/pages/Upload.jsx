import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import VideoCard from '../components/VideoCard';
import { FaTrash } from "react-icons/fa";
import timeSince from '../utils/date';

function Upload() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isAuthenticated, token } = useSelector((state) => state.auth);
  const { sidebarExtend } = useSelector((state) => state.category);
  
  const [videoUrl, setVideoUrl] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [myUploads, setMyUploads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    // Load user's uploads
    if (token) {
      axios.get('http://localhost:5000/api/upload', {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => setMyUploads(res.data))
      .catch(err => console.error(err));
    }
  }, [isAuthenticated, token, navigate]);

const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const res = await axios.post('http://localhost:5000/api/upload', 
        { videoUrl, title, description },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.success) {
        setSuccess('Video uploaded successfully!');
        setMyUploads([res.data.upload, ...myUploads]);
        setVideoUrl('');
        setTitle('');
        setDescription('');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (uploadId) => {
    if (!window.confirm('Are you sure you want to delete this video?')) {
      return;
    }
    try {
      await axios.delete(`http://localhost:5000/api/upload/${uploadId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMyUploads(myUploads.filter(u => u.id !== uploadId));
    } catch (err) {
      alert(err.response?.data?.error || 'Delete failed');
    }
  };

  var aDay = 24 * 60 * 60 * 1000;

  return (
    <>
      <div className={`sm:hidden overlayEffect ${sidebarExtend ? "block" : "hidden"}`}></div>
      <div className={`pl-0 ${sidebarExtend ? "sm:pl-[180px]" : "sm:pl-[70px]"} pt-20 mx-3 sm:ml-4 md:pr-[28px] lg:pr-14 max-w-[100%]`}>
        
        {/* Upload Form */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Upload YouTube Video</h2>
          
          {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
          {success && <div className="bg-green-100 text-green-700 p-3 rounded mb-4">{success}</div>}
          
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">YouTube Video URL *</label>
              <input
                type="text"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Video title"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Video description"
                rows="3"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="bg-red-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-red-700 disabled:opacity-50"
            >
              {loading ? 'Uploading...' : 'Upload Video'}
            </button>
          </form>
        </div>

{/* My Uploads Section */}
        <div>
          <h3 className="text-lg font-bold text-gray-800 mb-4">My Uploads</h3>
          <div className="feedGrid grid sm:grid-cols-2 md:grid-cols-3 2xl:grid-cols-4 gap-x-[4%] gap-y-6">
            {myUploads.length === 0 ? (
              <div className="col-span-full text-center py-10 text-gray-500">
                No uploaded videos yet. Upload your first video above!
              </div>
            ) : (
              myUploads.map((upload, index) => (
                <div key={index} className="relative">
                  <VideoCard
                    title={upload.title}
                    thumbnail={`https://img.youtube.com/vi/${upload.videoId}/mqdefault.jpg`}
                    on={timeSince(new Date(Date.parse(upload.createdAt) - aDay))}
                    channel={user?.email?.split('@')[0] || 'You'}
                    channelId={upload.userId}
                    videoId={upload.videoId}
                  />
                  <button
                    onClick={() => handleDelete(upload.id)}
                    className="absolute top-2 right-2 bg-red-600 text-white p-2 rounded-full hover:bg-red-700"
                    title="Delete video"
                  >
                    <FaTrash className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </>
  );
}

export default Upload;
