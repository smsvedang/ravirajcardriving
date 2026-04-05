'use client';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-black text-white py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div>
            <h3 className="text-lg font-bold mb-2">Raviraj Driving School</h3>
            <p className="text-gray-400">Professional car driving training in Manasa, Neemuch</p>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-2">Contact</h3>
            <p className="text-gray-400">
              <a href="tel:919755777002" className="hover:text-primary transition">
                📞 +91 9755777002
              </a>
            </p>
            <p className="text-gray-400">
              <a href="https://wa.me/919755777002" className="hover:text-primary transition">
                💬 WhatsApp Chat
              </a>
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-2">Location</h3>
            <p className="text-gray-400 text-sm">
              Choudhary Colony, Manasa<br />
              Dist-Neemuch, M.P. 458110
            </p>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6 text-center text-sm text-gray-400">
          <p className="mb-2">
            © {currentYear} Raviraj Car Driving School. All rights reserved.
          </p>
          <p className="text-xs">
            Designed by <span className="text-primary font-semibold">Vedang Soni</span> | 
            <a href="https://github.com/smsvedang/ravirajcardriving" className="text-primary hover:underline ml-1">
              GitHub
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
