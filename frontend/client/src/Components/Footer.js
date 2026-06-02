export default function Footer() {
    return (
      <footer className="bg-gray-900 text-gray-300 py-4 mt-6">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-2 text-sm">
          
          {/* LEFT */}
          <p>
            © {new Date().getFullYear()} CrowdWise System
          </p>
  
          {/* CENTER */}
          <p>
            Built with React ⚛️ | .NET 🚀 | PostgreSQL 🐘
          </p>
  
          {/* RIGHT */}
          <p className="text-gray-400">
            Smart Crowd Prediction Dashboard
          </p>
        </div>
      </footer>
    );
  }