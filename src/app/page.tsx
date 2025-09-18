"use client";

export default function Home() {
  return (
    <div className="bg-gray-50 text-gray-900">
      {/* Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-5">
          <h1 className="text-2xl font-bold text-blue-600">TechWorld</h1>
          <ul className="flex space-x-6 font-medium">
            <li><a href="#home" className="hover:text-blue-600">Home</a></li>
            <li><a href="#services" className="hover:text-blue-600">Services</a></li>
            <li><a href="#about" className="hover:text-blue-600">About</a></li>
            <li><a href="#team" className="hover:text-blue-600">Team</a></li>
            <li><a href="#contact" className="hover:text-blue-600">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="bg-blue-600 text-white text-center py-24 px-6">
        <h2 className="text-5xl font-bold mb-4">Innovating the Future</h2>
        <p className="max-w-2xl mx-auto text-lg">
          TechWorld delivers cutting-edge software solutions, mobile apps, and digital transformation services worldwide.
        </p>
        <button className="mt-6 px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100">
          Get Started
        </button>
      </section>

      {/* Services */}
      <section id="services" className="py-20 max-w-7xl mx-auto px-6">
        <h3 className="text-3xl font-bold text-center mb-12">Our Services</h3>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-xl font-semibold mb-3">Web Development</h4>
            <p>Building responsive, modern, and secure websites for businesses of all sizes.</p>
          </div>
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-xl font-semibold mb-3">Mobile Apps</h4>
            <p>Native and cross-platform mobile apps for Android and iOS with smooth UI/UX.</p>
          </div>
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-xl font-semibold mb-3">Cloud Solutions</h4>
            <p>Helping companies migrate, scale, and manage applications in the cloud.</p>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-gray-100 py-20 px-6 text-center">
        <h3 className="text-3xl font-bold mb-6">About TechWorld</h3>
        <p className="max-w-3xl mx-auto text-gray-700">
          Founded in 2020, TechWorld is a global software company with a mission to empower businesses through technology.
          With a team of 200+ engineers and designers, we have delivered 500+ projects in 30+ countries.
        </p>
      </section>

      {/* Team */}
      <section id="team" className="py-20 max-w-7xl mx-auto px-6">
        <h3 className="text-3xl font-bold text-center mb-12">Meet Our Experts</h3>
        <div className="grid md:grid-cols-3 gap-10 text-center">
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-xl font-semibold">Ali Raza</h4>
            <p className="text-gray-600">CEO & Founder</p>
          </div>
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-xl font-semibold">Ayesha Khan</h4>
            <p className="text-gray-600">Lead Developer</p>
          </div>
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-xl font-semibold">Hamza Malik</h4>
            <p className="text-gray-600">UI/UX Designer</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-blue-600 text-white py-20 px-6 text-center">
        <h3 className="text-3xl font-bold mb-6">Contact Us</h3>
        <form className="max-w-xl mx-auto">
          <input type="text" placeholder="Your Name" className="w-full p-3 rounded mb-4 text-black"/>
          <input type="email" placeholder="Your Email" className="w-full p-3 rounded mb-4 text-black"/>
          <textarea placeholder="Your Message" rows={4} className="w-full p-3 rounded mb-4 text-black"></textarea>
          <button className="w-full bg-white text-blue-600 py-3 font-semibold rounded hover:bg-gray-100">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center">
        <p>© 2025 TechWorld. All rights reserved.</p>
      </footer>
    </div>
  );
}
