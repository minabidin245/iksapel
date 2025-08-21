import React, { useState } from "react";

const AlumniPage = () => {
  const [alumniList] = useState([
    {
      id: 1,
      foto: "https://randomuser.me/api/portraits/men/21.jpg",
      nama: "Hafidz Maulana",
      kecamatan: "Gresik",
      tahunLulus: "2015",
      alamat: "Jl. KH Ahmad Dahlan No. 12",
      desa: "Sidomukti",
      kabupaten: "Gresik",
      tahunMasuk: "2010",
      whatsapp: "6281234567890",
    },
    {
      id: 2,
      foto: "https://randomuser.me/api/portraits/women/34.jpg",
      nama: "Aisyah Putri",
      kecamatan: "Kediri",
      tahunLulus: "2018",
      alamat: "Jl. Pesantren 45",
      desa: "Mojoroto",
      kabupaten: "Kediri",
      tahunMasuk: "2013",
      whatsapp: "6289876543210",
    },
    {
      id: 3,
      foto: "https://randomuser.me/api/portraits/men/55.jpg",
      nama: "Fathur Rahman",
      kecamatan: "Blitar",
      tahunLulus: "2020",
      alamat: "Jl. Diponegoro No. 9",
      desa: "Sanan",
      kabupaten: "Blitar",
      tahunMasuk: "2015",
      whatsapp: "6282233445566",
    },
  ]);

  const [search, setSearch] = useState("");
  const [selectedAlumni, setSelectedAlumni] = useState(null);

  const filteredAlumni = alumniList.filter((alumni) =>
    alumni.nama.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-gradient-to-b from-blue-50 to-gray-100 min-h-screen">
      <h2 className="text-3xl font-extrabold mb-6 text-gray-800 text-center tracking-wide">
        📖 Data Alumni
      </h2>

      {/* Search Input */}
      <div className="flex justify-center mb-8">
        <input
          type="text"
          placeholder="🔍 Cari nama alumni..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/2 p-3 border border-gray-300 rounded-2xl shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none bg-white/70 backdrop-blur-sm"
        />
      </div>

      {/* List Alumni */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAlumni.map((alumni) => (
          <div
            key={alumni.id}
            className="group relative bg-white/80 backdrop-blur-md border border-gray-200 rounded-2xl shadow-md hover:shadow-lg transition transform hover:-translate-y-1"
          >
            <div className="p-4 flex items-center gap-4">
              {/* Foto */}
              <img
                src={alumni.foto}
                alt={alumni.nama}
                className="w-20 h-24 rounded-xl object-cover border-2 border-gray-200 shadow-sm group-hover:scale-105 transition"
              />

              {/* Data & Tombol */}
              <div className="flex-1">
                <h3 className="font-semibold text-lg text-gray-800 group-hover:text-blue-600 transition">
                  {alumni.nama}
                </h3>
                <p className="text-sm text-gray-600">
                  {alumni.desa}, {alumni.kecamatan}
                </p>
                <p className="mt-1 text-sm font-medium text-blue-500">
                  🎓 {alumni.tahunLulus}
                </p>

                {/* Tombol Detail langsung di bawah data */}
                <button
                  className="mt-2 px-3 py-1.5 text-sm bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg shadow hover:from-blue-600 hover:to-indigo-600 transition"
                  onClick={() => setSelectedAlumni(alumni)}
                >
                  Detail
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Detail */}
      {selectedAlumni && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-3xl shadow-xl p-8 w-96 relative animate-fadeIn">
            {/* Tombol Close */}
            <button
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
              onClick={() => setSelectedAlumni(null)}
            >
              ✖
            </button>

            {/* Foto & Nama */}
            <div className="flex flex-col items-center mb-6">
              <img
                src={selectedAlumni.foto}
                alt={selectedAlumni.nama}
                className="w-28 h-32 rounded-2xl object-cover border-4 border-blue-200 shadow-md"
              />
              <h3 className="text-xl font-bold text-gray-800 mt-3">
                {selectedAlumni.nama}
              </h3>
              <p className="text-sm text-blue-500 font-medium">
                🎓 {selectedAlumni.tahunLulus}
              </p>
            </div>

            {/* Data Detail */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-gray-700">
              <p className="font-semibold">Alamat</p>
              <p>{selectedAlumni.alamat}</p>

              <p className="font-semibold">Desa</p>
              <p>{selectedAlumni.desa}</p>

              <p className="font-semibold">Kecamatan</p>
              <p>{selectedAlumni.kecamatan}</p>

              <p className="font-semibold">Kabupaten</p>
              <p>{selectedAlumni.kabupaten}</p>

              <p className="font-semibold">Tahun Masuk</p>
              <p>{selectedAlumni.tahunMasuk}</p>

              <p className="font-semibold">Tahun Lulus</p>
              <p>{selectedAlumni.tahunLulus}</p>

              <p className="font-semibold">WhatsApp</p>
              <p>
                <a
                  href={`https://wa.me/${selectedAlumni.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-600 hover:underline"
                >
                  {selectedAlumni.whatsapp}
                </a>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AlumniPage;
