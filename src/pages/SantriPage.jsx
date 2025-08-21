import React, { useState } from "react";

const SantriPage = () => {
  const [santriList] = useState([
    {
      id: 1,
      foto: "https://randomuser.me/api/portraits/men/11.jpg",
      nama: "Muhammad Arif",
      kecamatan: "Lamongan",
      alamat: "Jl. Sunan Giri No. 7",
      desa: "Sukorejo",
      kabupaten: "Lamongan",
      tahunMasuk: "2022",
      whatsapp: "6281231112233",
      pondok: "Assalamah",
      kamar: "V 49",
    },
    {
      id: 2,
      foto: "https://randomuser.me/api/portraits/women/22.jpg",
      nama: "Nur Aini",
      kecamatan: "Jombang",
      alamat: "Jl. Pesantren No. 45",
      desa: "Tambakberas",
      kabupaten: "Jombang",
      tahunMasuk: "2021",
      whatsapp: "628987332211",
      pondok: "Darussalam",
      kamar: "III 12",
    },
    {
      id: 3,
      foto: "https://randomuser.me/api/portraits/men/33.jpg",
      nama: "Ahmad Fauzi",
      kecamatan: "Malang",
      alamat: "Jl. Merdeka Barat No. 12",
      desa: "Lowokwaru",
      kabupaten: "Malang",
      tahunMasuk: "2023",
      whatsapp: "6282233445566",
      pondok: "Al-Falah",
      kamar: "II 07",
    },
  ]);

  const [search, setSearch] = useState("");
  const [selectedSantri, setSelectedSantri] = useState(null);

  const filteredSantri = santriList.filter((santri) =>
    santri.nama.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-gradient-to-b from-green-50 to-gray-100 min-h-screen">
      <h2 className="text-3xl font-extrabold mb-6 text-gray-800 text-center tracking-wide">
        🕌 Data Santri
      </h2>

      {/* Search Input */}
      <div className="flex justify-center mb-8">
        <input
          type="text"
          placeholder="🔍 Cari nama santri..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/2 p-3 border border-gray-300 rounded-2xl shadow-sm focus:ring-2 focus:ring-green-400 focus:outline-none bg-white/70 backdrop-blur-sm"
        />
      </div>

      {/* List Santri */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSantri.map((santri) => (
          <div
            key={santri.id}
            className="group relative bg-white/80 backdrop-blur-md border border-gray-200 rounded-2xl shadow-md hover:shadow-lg transition transform hover:-translate-y-1"
          >
            <div className="p-4 flex items-center gap-4">
              {/* Foto */}
              <img
                src={santri.foto}
                alt={santri.nama}
                className="w-20 h-24 rounded-xl object-cover border-2 border-gray-200 shadow-sm group-hover:scale-105 transition"
              />

              {/* Data & Tombol */}
              <div className="flex-1">
                <h3 className="font-semibold text-lg text-gray-800 group-hover:text-green-600 transition">
                  {santri.nama}
                </h3>
                <p className="text-sm text-gray-600">
                  {santri.desa}, {santri.kecamatan}
                </p>
                <p className="mt-1 text-sm font-medium text-green-500">
                  {santri.pondok}, {santri.kamar}
                </p>

                <button
                  className="mt-2 px-3 py-1.5 text-sm bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg shadow hover:from-green-600 hover:to-emerald-600 transition"
                  onClick={() => setSelectedSantri(santri)}
                >
                  Detail
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Detail */}
      {selectedSantri && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-3xl shadow-xl p-8 w-96 relative animate-fadeIn">
            {/* Tombol Close */}
            <button
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
              onClick={() => setSelectedSantri(null)}
            >
              ✖
            </button>

            {/* Foto & Nama */}
            <div className="flex flex-col items-center mb-6">
              <img
                src={selectedSantri.foto}
                alt={selectedSantri.nama}
                className="w-28 h-32 rounded-2xl object-cover border-4 border-green-200 shadow-md"
              />
              <h3 className="text-xl font-bold text-gray-800 mt-3">
                {selectedSantri.nama}
              </h3>
              <p className="text-sm text-green-500 font-medium">
                {selectedSantri.pondok}, {selectedSantri.kamar}
              </p>
            </div>

            {/* Data Detail */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-gray-700">
              <p className="font-semibold">Alamat</p>
              <p>{selectedSantri.alamat}</p>

              <p className="font-semibold">Desa</p>
              <p>{selectedSantri.desa}</p>

              <p className="font-semibold">Kecamatan</p>
              <p>{selectedSantri.kecamatan}</p>

              <p className="font-semibold">Kabupaten</p>
              <p>{selectedSantri.kabupaten}</p>

              <p className="font-semibold">Tahun Masuk</p>
              <p>{selectedSantri.tahunMasuk}</p>

              <p className="font-semibold">WhatsApp</p>
              <p>
                <a
                  href={`https://wa.me/${selectedSantri.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-600 hover:underline"
                >
                  {selectedSantri.whatsapp}
                </a>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SantriPage;
