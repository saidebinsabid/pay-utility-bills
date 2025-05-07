import React, { useContext } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import { Link } from 'react-router';
import Loading from './Loading';

const MyProfile = () => {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <Loading />;
  if (!user) return <div className="text-center text-red-500 mt-10">Not logged in</div>;

  return (
    <div className="w-11/12 md:max-w-md mx-auto mt-10 p-6 rounded-lg shadow-md border border-gray-200 text-center space-y-4">
      {/* Profile Image */}
      <div className="relative w-24 h-24 mx-auto rounded-full overflow-hidden bg-gradient-to-br from-[#006a4e] to-[#f42a41]">
        <img
          src={user.photoURL || '/default-avatar.png'}
          alt="User"
          className="w-24 h-24 p-2 rounded-full object-contain"
        />
      </div>

      {/* Name */}
      <h2 className="text-2xl font-semibold">{user.displayName}</h2>
      <p className="text-gray-600">{user.email}</p>

      {/* Update Profile Button */}
      <Link to="/profile/update">
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Update
        </button>
      </Link>
    </div>
  );
};

export default MyProfile;
