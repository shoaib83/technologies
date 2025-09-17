 export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* Header */}
      <header className="text-center py-8 bg-white shadow">
        <h1 className="text-3xl font-bold">
          Shoaib Hassan – <span className="text-blue-600">Specialist in Artificial Intelligence</span>
        </h1>
      </header>

      {/* Buttons */}
      <div className="flex justify-center gap-4 py-6">
        <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Explore
        </button>
        <button className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
          Learn More
        </button>
        <button className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
          Contact Me
        </button>
      </div>

      {/* Template 1: Hero Section */}
      <section className="p-10 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-center">
        <h2 className="text-4xl font-bold">Welcome to My Portfolio</h2>
        <p className="mt-4 text-lg">Building AI solutions with modern web technologies</p>
      </section>

      {/* Template 2: About */}
      <section className="p-10 bg-white text-center">
        <h2 className="text-2xl font-semibold">About Me</h2>
        <p className="mt-4 max-w-2xl mx-auto">
          I am an AI Specialist with experience in machine learning, deep learning,
          and full-stack web development using Next.js.
        </p>
      </section>

      {/* Template 3: Services */}
      <section className="p-10 bg-gray-100 text-center">
        <h2 className="text-2xl font-semibold">My Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <div className="p-6 bg-white shadow rounded-lg">AI Consulting</div>
          <div className="p-6 bg-white shadow rounded-lg">Web Development</div>
          <div className="p-6 bg-white shadow rounded-lg">Data Science</div>
        </div>
      </section>

      {/* Template 4: Portfolio */}
      <section className="p-10 bg-white text-center">
        <h2 className="text-2xl font-semibold">Portfolio</h2>
        <p className="mt-4">Here are some of my recent AI & Web projects.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <div className="p-6 bg-gray-200 rounded-lg">Project 1</div>
          <div className="p-6 bg-gray-200 rounded-lg">Project 2</div>
          <div className="p-6 bg-gray-200 rounded-lg">Project 3</div>
        </div>
      </section>

      {/* Template 5: Contact */}
      <section className="p-10 bg-gray-100 text-center">
        <h2 className="text-2xl font-semibold">Contact Me</h2>
        <p className="mt-4">Get in touch for collaborations and AI projects.</p>
        <form className="mt-6 max-w-md mx-auto space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 border rounded-lg"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 border rounded-lg"
          />
          <textarea
            placeholder="Your Message"
            className="w-full p-3 border rounded-lg"
            rows={4}
          ></textarea>
          <button className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center bg-white shadow mt-10">
        <p>© {new Date().getFullYear()} Shoaib Hassan. All rights reserved.</p>
      </footer>
    </main>
  );
}
