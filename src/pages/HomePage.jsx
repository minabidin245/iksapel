import React from "react";
import { useNavigate } from "react-router-dom";
import { FaUserGraduate, FaUsers, FaBus } from "react-icons/fa";
import Slider from "react-slick";

const HomePage = () => {
  const navigate = useNavigate();

  // Menu utama
  const menu = [
    { icon: <FaUserGraduate size={30} />, label: "Santri", path: "/santri" },
    { icon: <FaUsers size={30} />, label: "Alumni", path: "/alumni" },
    { icon: <FaBus size={30} />, label: "Rombongan", path: "/rombongan" },
  ];

  // Data karosel dummy (nantinya bisa ambil dari API dashboard admin)
  const carouselItems = [
    { img: "https://source.unsplash.com/800x400/?mosque", caption: "Kegiatan Santri" },
    { img: "https://source.unsplash.com/800x400/?students", caption: "Alumni Berprestasi" },
    { img: "https://source.unsplash.com/800x400/?bus", caption: "Rombongan Perjalanan" },
  ];

  // Setting react-slick
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-green-400 via-blue-400 to-purple-500 text-white">
      {/* Banner Sapaan */}
      <div className="w-full p-6 text-left shadow-lg bg-opacity-20 backdrop-blur-md">
        <h2 className="text-xl font-bold">Assalamualaikum, Minabidin 👋</h2>
        <p className="text-sm opacity-90">Selamat datang di IKSAPEL App</p>
      </div>

      {/* Menu utama */}
      <div className="grid grid-cols-3 gap-4 px-6 mt-6">
        {menu.map((item, idx) => (
          <div
            key={idx}
            onClick={() => navigate(item.path)}
            className="flex flex-col items-center justify-center bg-white text-gray-800 rounded-2xl shadow-md p-4 cursor-pointer 
                       hover:shadow-lg hover:scale-105 transition transform duration-300"
          >
            <div className="bg-gradient-to-r from-green-400 to-blue-500 p-3 rounded-full mb-2 text-white shadow-md">
              {item.icon}
            </div>
            <span className="font-medium text-sm">{item.label}</span>
          </div>
        ))}
      </div>

      {/* Banner Karosel */}
      <div className="w-full max-w-4xl mx-auto mt-8 px-6">
        <Slider {...sliderSettings}>
          {carouselItems.map((item, index) => (
            <div key={index} className="px-2">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img src={item.img} alt={item.caption} className="w-full h-48 object-cover" />
                <div className="bg-black bg-opacity-40 text-white text-center py-2">
                  {item.caption}
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      {/* Footer */}
      <div className="mt-10 text-sm opacity-80 text-center">
        IKSAPEL App - Versi 1.0
      </div>
    </div>
  );
};

export default HomePage;
