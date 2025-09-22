export default function HomePage() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
      {/* Left Side */}
      <div>
        <h2 className="text-4xl font-bold mb-4 text-gray-900">
          Welcome to <span className="text-blue-600">Intazar Khan</span>'s Website
        </h2>
        <p className="text-gray-700 mb-6">
          Explore my journey, services, portfolio, and ways to connect.  
          Built with Next.js 15, TypeScript, and TailwindCSS.
        </p>

        <div className="grid grid-cols-2 gap-4">
          <a href="/about" className="p-4 border border-blue-400 rounded-lg hover:bg-blue-50">About Me</a>
          <a href="/services" className="p-4 border border-blue-400 rounded-lg hover:bg-blue-50">Services</a>
          <a href="/portfolio" className="p-4 border border-blue-400 rounded-lg hover:bg-blue-50">Portfolio</a>
          <a href="/contact" className="p-4 border border-blue-400 rounded-lg hover:bg-blue-50">Contact</a>
        </div>
      </div>

      {/* Right Side JPG Image */}
      <div className="flex justify-center">
        <img
          src="/khan.jpg"
          alt="Exercising"
          className="rounded-xl shadow-lg w-[200px] h-[150px] object-cover"
        />
      </div>
    </div>
  );
}
