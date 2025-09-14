import React from 'react';

function Footer() {
  return (
    <footer className="bg-gray-50/80 backdrop-blur-sm text-purple-700 py-8 ">
      <div className="container-max text-center">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} Sendy Setyawan. All rights reserved.
        </p>
        <p className="mt-2 text-xs">
          Designed and developed with passion.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
