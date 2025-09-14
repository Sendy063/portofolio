import React from 'react';

function WebGLFallback() {
  return (
    <section className="h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 section-padding">
      <div className="text-center text-white max-w-2xl px-4">
        <h1 className="text-7xl md:text-8xl font-extrabold mb-6 gradient-text">
          Welcome to My Portfolio
        </h1>
        <p className="text-xl md:text-2xl mb-12 text-gray-300 font-light">
          Interactive 3D Experience with Modern Design
        </p>
        <div className="glass-effect p-8 rounded-2xl shadow-2xl">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold mb-4 text-white">WebGL Not Supported</h2>
          <p className="text-lg text-gray-300 leading-relaxed mb-8">
            Your browser does not support WebGL, which is required for the full 3D experience.
            Please update your browser or enable WebGL to view the complete portfolio with interactive 3D elements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary">
              Update Browser
            </button>
            <button className="btn-secondary">
              Continue Anyway
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WebGLFallback;
