export default function PortfolioPage() {
  return (
    <div className="p-6 border border-blue-400 rounded-lg shadow-sm bg-white">
      <h2 className="text-3xl font-bold text-blue-600 mb-4">Portfolio</h2>
      <p className="text-gray-700 mb-4">Highlighted projects:</p>
      <ul className="list-disc pl-6 space-y-2 text-gray-700">
        <li>E-commerce Store with Next.js</li>
        <li>Corporate Website for Multinational Setup</li>
        <li>Personal Portfolio & Blog</li>
      </ul>
    </div>
  );
}
