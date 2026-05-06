import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

function Settings() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const { sidebarExtend } = useSelector((state) => state.category);

  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [autoplay, setAutoplay] = useState(true);

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  return (
    <>
      <div className={`sm:hidden overlayEffect ${sidebarExtend ? "block" : "hidden"}`}></div>
      <div className={`pl-0 ${sidebarExtend ? "sm:pl-[180px]" : "sm:pl-[70px]"} pt-20 mx-3 sm:ml-4 md:pr-[28px] lg:pr-14 max-w-[100%]`}>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Settings</h2>

        {/* Account Section */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Account</h3>
          <div className="flex items-center gap-x-4 mb-4">
            <div className="w-14 h-14 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xl font-bold">
              {user?.email ? user.email[0].toUpperCase() : 'U'}
            </div>
            <div>
              <p className="font-medium text-gray-900">{user?.email || 'User'}</p>
              <p className="text-sm text-gray-500">Free Plan</p>
            </div>
          </div>
        </div>

        {/* Preferences Section */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Preferences</h3>

          <div className="flex items-center justify-between py-3 border-b border-gray-100">
            <div>
              <p className="font-medium text-gray-800">Dark Mode</p>
              <p className="text-sm text-gray-500">Switch between light and dark themes</p>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${darkMode ? 'bg-indigo-600' : 'bg-gray-300'}`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${darkMode ? 'translate-x-6' : 'translate-x-1'}`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between py-3 border-b border-gray-100">
            <div>
              <p className="font-medium text-gray-800">Notifications</p>
              <p className="text-sm text-gray-500">Receive alerts for new uploads and comments</p>
            </div>
            <button
              onClick={() => setNotifications(!notifications)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${notifications ? 'bg-indigo-600' : 'bg-gray-300'}`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${notifications ? 'translate-x-6' : 'translate-x-1'}`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between py-3">
            <div>
              <p className="font-medium text-gray-800">Autoplay</p>
              <p className="text-sm text-gray-500">Automatically play next recommended video</p>
            </div>
            <button
              onClick={() => setAutoplay(!autoplay)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${autoplay ? 'bg-indigo-600' : 'bg-gray-300'}`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${autoplay ? 'translate-x-6' : 'translate-x-1'}`}
              />
            </button>
          </div>
        </div>

        {/* Privacy Section */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Privacy</h3>
          <div className="space-y-3">
            <button className="w-full text-left py-2 px-3 rounded-lg hover:bg-gray-50 text-gray-700 font-medium transition">
              Manage watch history
            </button>
            <button className="w-full text-left py-2 px-3 rounded-lg hover:bg-gray-50 text-gray-700 font-medium transition">
              Clear search history
            </button>
            <button className="w-full text-left py-2 px-3 rounded-lg hover:bg-gray-50 text-red-600 font-medium transition">
              Delete account
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Settings;

