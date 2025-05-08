// Pages/UpdateProfile.jsx
import React, { useContext, useState } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const UpdateProfile = () => {
  const { user, updateUser, setUser } = useContext(AuthContext);
  const [name, setName] = useState(user?.displayName || '');
  const [photoURL, setPhotoURL] = useState(user?.photoURL || '');
  const navigate = useNavigate();

  const handleUpdate = (e) => {
    e.preventDefault();
    updateUser({ displayName: name, photoURL })
      .then(() => {
        setUser({ ...user, displayName: name, photoURL });
        toast.success('Congress! Profile updated successfully!');
        navigate('/profile');
      })
      .catch(() => {
        // console.error("Update failed:", err);
        toast.error('Failed to update profile.');
      });
  };
  

  return (
    <form onSubmit={handleUpdate} className="max-w-md mx-auto mt-10 p-6 border rounded shadow space-y-4">
      <h2 className="text-xl font-bold text-center">Update Your Profile</h2>
      <div>
        <label className="block mb-1 font-medium">Name</label>
        <input
          className="w-full border px-3 py-2 rounded"
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
        />
      </div>
      <div>
        <label className="block mb-1 font-medium">Photo URL</label>
        <input
          className="w-full border px-3 py-2 rounded"
          type="text"
          value={photoURL}
          onChange={e => setPhotoURL(e.target.value)}
        />
      </div>
      <button type="submit" className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">
        Update Information
      </button>
    </form>
  );
};

export default UpdateProfile;
