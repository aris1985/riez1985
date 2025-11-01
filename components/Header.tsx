import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="text-center p-6 md:p-10 border-b border-gray-700/50">
            <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500 mb-2">
                Coba Produk Virtual AI
            </h1>
            <p className="text-lg text-gray-400 max-w-3xl mx-auto">
                Unggah foto model dan produk, dan biarkan AI kami membuat gambar interaksi mereka yang realistis.
            </p>
        </header>
    );
};

export default Header;
