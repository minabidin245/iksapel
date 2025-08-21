import React from "react";

const ModalDetail = ({ data, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg w-96">
        <img src={data.foto} alt={data.nama} className="w-24 h-24 rounded-full mx-auto mb-4" />
        <h2 className="text-xl font-bold text-center mb-2">{data.nama}</h2>
        <p className="text-gray-600">Alamat: {data.alamat}, {data.desa}, {data.kecamatan}, {data.kabupaten}</p>
        <p className="text-gray-600">Tahun Masuk: {data.tahunMasuk}</p>
        {data.whatsapp && <p className="text-gray-600">WhatsApp: {data.whatsapp}</p>}
        <button
          onClick={onClose}
          className="mt-4 bg-red-500 text-white px-4 py-2 rounded w-full"
        >
          Tutup
        </button>
      </div>
    </div>
  );
};

export default ModalDetail;
