export default function Navbar() {
  return (
    <nav className="bg-white border-b border-blue-300 shadow-sm">
      <div className="container mx-auto flex justify-between items-center p-4">
        <h1 className="text-xl font-bold text-blue-600">Intazar Khan</h1>
        <div className="space-x-6">
          <a href="/" className="text-gray-700 hover:text-blue-600 border-b-2 border-transparent hover:border-blue-500">Home</a>
          <a href="/about" className="text-gray-700 hover:text-blue-600 border-b-2 border-transparent hover:border-blue-500">About</a>
          <a href="/services" className="text-gray-700 hover:text-blue-600 border-b-2 border-transparent hover:border-blue-500">Services</a>
          <a href="/portfolio" className="text-gray-700 hover:text-blue-600 border-b-2 border-transparent hover:border-blue-500">Portfolio</a>
          <a href="/contact" className="text-gray-700 hover:text-blue-600 border-b-2 border-transparent hover:border-blue-500">Contact</a>
        </div>
      </div>
    </nav>
  );
}
