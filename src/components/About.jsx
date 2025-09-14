import React from 'react';
import img2 from '../assets/img/2.png';

function About() {
  return (
    <section className="relative section-padding z-10">
      <div className="absolute inset-0"></div>
      <div className="container-max relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4 gradient-text">
            Tentang Saya
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </div>
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1">
            <div className="relative">
              <img
                src={img2}
                alt="Profile"
                className="rounded-2xl shadow-2xl mx-auto transform hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">👨‍💻</span>
              </div>
            </div>
          </div>
          <div className="flex-1 text-left">
            <h3 className="text-3xl font-semibold mb-6 text-white">Mahasiswa Informatika yang Antusias</h3>
            <p className="text-lg leading-relaxed text-white mb-6">
              Halo, saya Sendy Setyawan, mahasiswa jurusan Informatika yang memiliki passion dalam pengembangan web dan teknologi digital.
              Saya senang menciptakan aplikasi web interaktif dan menarik yang menggabungkan desain modern dengan fungsionalitas yang kuat.
            </p>
            <p className="text-lg leading-relaxed text-white mb-8">
              Di luar waktu kuliah, saya sering mengeksplorasi teknologi terbaru, belajar framework baru, dan mengerjakan proyek pribadi
              yang membantu saya mengasah keterampilan programming dan kreativitas dalam bidang IT.
            </p>
            <div className="flex flex-wrap gap-4">
              <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">React</span>
              <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">Three.js</span>
              <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">Node.js</span>
              <span className="px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">JavaScript</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
