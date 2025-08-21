import React, { useState } from "react";

const RegisterPage = () => {
  const [form, setForm] = useState({
    nama: "",
    desa: "",
    kecamatan: "",
    statusSantri: "Baru",
    jenisKelamin: "",
    noWhatsApp: "",
    pondok: "",
    kamar: "",
    titik: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Data berhasil dikirim:\n" + JSON.stringify(form, null, 2));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-300 via-blue-300 to-purple-400 p-6 pb-20">
      <h1 className="text-xl font-bold mb-4 text-white">Formulir Pendaftaran</h1>
      <form onSubmit={handleSubmit} className="bg-white p-4 rounded-xl shadow-lg space-y-3">
        <input type="text" name="nama" placeholder="Nama Lengkap"
          value={form.nama} onChange={handleChange} className="w-full p-2 border rounded" required />
        <input type="text" name="desa" placeholder="Desa"
          value={form.desa} onChange={handleChange} className="w-full p-2 border rounded" />
        <input type="text" name="kecamatan" placeholder="Kecamatan"
          value={form.kecamatan} onChange={handleChange} className="w-full p-2 border rounded" />
        
        <select name="statusSantri" value={form.statusSantri} onChange={handleChange}
          className="w-full p-2 border rounded">
          <option>Baru</option>
          <option>Lama</option>
        </select>

        <select name="jenisKelamin" value={form.jenisKelamin} onChange={handleChange}
          className="w-full p-2 border rounded">
          <option value="">Jenis Kelamin</option>
          <option>Laki-laki</option>
          <option>Perempuan</option>
        </select>

        <input type="text" name="noWhatsApp" placeholder="Nomor WhatsApp"
          value={form.noWhatsApp} onChange={handleChange} className="w-full p-2 border rounded" />
        <input type="text" name="pondok" placeholder="Pondok"
          value={form.pondok} onChange={handleChange} className="w-full p-2 border rounded" />
        <input type="text" name="kamar" placeholder="Kamar"
          value={form.kamar} onChange={handleChange} className="w-full p-2 border rounded" />
        <input type="text" name="titik" placeholder="Titik Pemberangkatan"
          value={form.titik} onChange={handleChange} className="w-full p-2 border rounded" />

        <button type="submit"
          className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition">
          Daftar
        </button>
      </form>
    </div>
  );
};

export default RegisterPage;
