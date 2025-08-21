import React, { useState } from "react";

const RombonganPage = () => {
  const [tab, setTab] = useState("data");

  return (
    <div className="p-4">
      <div className="flex gap-4 mb-4">
        <button
          onClick={() => setTab("data")}
          className={`px-4 py-2 rounded ${
            tab === "data" ? "bg-green-500 text-white" : "bg-gray-200"
          }`}
        >
          Data Rombongan
        </button>
        <button
          onClick={() => setTab("form")}
          className={`px-4 py-2 rounded ${
            tab === "form" ? "bg-green-500 text-white" : "bg-gray-200"
          }`}
        >
          Pendaftaran
        </button>
      </div>

      {tab === "data" && (
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Nama</th>
              <th className="border p-2">Kecamatan</th>
              <th className="border p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">Ahmad</td>
              <td className="border p-2">Kedung</td>
              <td className="border p-2">Santri Baru</td>
            </tr>
          </tbody>
        </table>
      )}

      {tab === "form" && (
        <form className="space-y-4">
          <input type="text" placeholder="Nama" className="w-full border p-2 rounded" />
          <input type="text" placeholder="Desa" className="w-full border p-2 rounded" />
          <input type="text" placeholder="Kecamatan" className="w-full border p-2 rounded" />
          <select className="w-full border p-2 rounded">
            <option>Status Santri</option>
            <option>Baru</option>
            <option>Lama</option>
          </select>
          <select className="w-full border p-2 rounded">
            <option>Jenis Kelamin</option>
            <option>Laki-laki</option>
            <option>Perempuan</option>
          </select>
          <input type="text" placeholder="Nomor WhatsApp" className="w-full border p-2 rounded" />
          <input type="text" placeholder="Pondok" className="w-full border p-2 rounded" />
          <input type="text" placeholder="Kamar" className="w-full border p-2 rounded" />
          <input type="text" placeholder="Titik Pemberangkatan" className="w-full border p-2 rounded" />
          <button type="submit" className="w-full bg-green-500 text-white py-2 rounded">
            Daftar
          </button>
        </form>
      )}
    </div>
  );
};

export default RombonganPage;
