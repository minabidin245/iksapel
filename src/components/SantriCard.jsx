import React from "react";

const SantriCard = ({ data, onDetail }) => {
  return (
    <div className="bg-white rounded-lg shadow p-4 flex items-center gap-4">
      <img src={data.foto} alt={data.nama} className="w-16 h-16 rounded-full" />
      <div>
        <h3 className="font-bold">{data.nama}</h3>
        <p className="text-sm text-gray-600">{data.kecamatan} - {data.pondok} - {data.kamar}</p>
        <button
          onClick={onDetail}
          className="mt-2 px-3 py-1 bg-green-500 text-white rounded text-sm"
        >
          Detail
        </button>
      </div>
    </div>
  );
};

export default SantriCard;
