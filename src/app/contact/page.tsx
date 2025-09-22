export default function ContactPage() {
  return (
    <div className="p-6 border border-blue-400 rounded-lg shadow-sm bg-white">
      <h2 className="text-3xl font-bold text-blue-600 mb-4">Contact Me</h2>
      <p className="text-gray-700 mb-4">
        Feel free to reach out for collaborations or inquiries.
      </p>
      <form className="space-y-4">
        <input type="text" placeholder="Your Name" className="w-full border border-gray-300 p-2 rounded" />
        <input type="email" placeholder="Your Email" className="w-full border border-gray-300 p-2 rounded" />
        <textarea placeholder="Your Message" className="w-full border border-gray-300 p-2 rounded" rows={4} />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Send Message
        </button>
      </form>
    </div>
  );
}
