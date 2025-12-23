import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-t from-gray-900 to-black border-t border-gray-800 py-12">
      <div className="container mx-auto px-6 text-center">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">MS</span>
          </div>
          <span className="text-xl font-bold gradient-text">Moiz.dev</span>
        </div>
        <p className="text-gray-400">&copy; Abdul Moiz Shakeel Shaikh. All rights reserved.</p>
        <p className="text-gray-500 text-sm mt-2"></p>
      </div>
    </footer>
  );
};

export default Footer;