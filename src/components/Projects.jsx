import React, { useState } from 'react';
import img1 from '../assets/img/1.jpg';

const projects = [
  {
    id: 1,
    title: 'Website E-commerce Modern',
    description: 'Platform belanja online dengan desain responsif dan integrasi pembayaran yang aman.',
    image: img1,
    link: '#',
  },
  {
    id: 2,
    title: 'Aplikasi Manajemen Tugas',
    description: 'Aplikasi web untuk mengelola tugas harian dengan fitur drag-and-drop dan notifikasi.',
    image: img1,
    link: '#',
  },
  {
    id: 3,
    title: 'Portfolio Interaktif 3D',
    description: 'Website portfolio dengan animasi 3D menggunakan Three.js dan efek visual menarik.',
    image: img1,
    link: '#',
  },
];

function ProjectCard({ project }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`group relative rounded-2xl overflow-hidden shadow-xl transform transition-all duration-500 cursor-pointer ${
        hovered ? 'scale-105 shadow-2xl' : ''
      }`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="absolute bottom-4 left-4 right-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <h3 className="text-white text-xl font-bold mb-2">{project.title}</h3>
          <p className="text-gray-200 text-sm">{project.description}</p>
        </div>
      </div>
      <div className="p-6 bg-white">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-gray-800">{project.title}</h3>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-sm px-4 py-2"
          >
            View Project
          </a>
        </div>
        <p className="text-gray-600 leading-relaxed">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">React</span>
          <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">Three.js</span>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  return (
    <section className="relative section-padding z-10">
      <div className="absolute inset-0 bg-gray-50/80 backdrop-blur-sm"></div>
      <div className="container-max relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4 gradient-text">
            Proyek Unggulan
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Jelajahi beberapa karya terbaru saya yang menampilkan teknologi web modern dan solusi kreatif.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
