import React from "react";
import { FaUserCircle } from "react-icons/fa";

const ProfilePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-300 via-blue-300 to-green-300 p-6 pb-20 flex flex-col items-center">
      <FaUserCircle size={100} className="text-gray-700 mb-4" />
      <h2 className="text-xl font-bold mb-1">Minabidin</h2>
      <p className="text-gray-700 mb-6">Anggota IKSAPEL</p>

      <div className="bg-white rounded-xl shadow-md w-full max-w-md p-4 space-y-2">
        <p><strong>Nama:</strong> Minabidin</p>
        <p><strong>Kecamatan:</strong> Example</p>
        <p><strong>Pondok:</strong> Pondok Modern</p>
        <p><strong>Kamar:</strong> A-12</p>
        <p><strong>No WhatsApp:</strong> 0812-xxxx-xxxx</p>
      </div>
    </div>
  );
};

export default ProfilePage;
