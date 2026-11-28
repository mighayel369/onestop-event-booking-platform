const Footer = () => {
    return (
        <footer className="bg-gray-950 text-white py-8 mt-12">
            <div className="max-w-7xl mx-auto px-6 text-center">
                <h2 className="text-xl font-bold">Onestop</h2>
                <p className="text-gray-400 mt-2">
                    Find and book everything for your event in one place.
                </p>
                <p className="text-gray-500 text-sm mt-5">
                    © {new Date().getFullYear()} Onestop. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;