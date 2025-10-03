// src/app/page.tsx
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center text-center text-white">
        <Image
          src="/college.jpg" // 👉 apni college ki image public folder me daal dena
          alt="College"
          fill
          className="object-cover brightness-60"
        />
        <div className="relative z-10">
          <h1 className="text-5xl font-bold mb-4 drop-shadow-lg">
            Girls Degree College
          </h1>
          <p className="text-lg md:text-2xl drop-shadow-md">
            Empowering Women Through Education
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-6 md:px-20 text-center bg-white">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">About Us</h2>
        <p className="max-w-3xl mx-auto text-gray-600 text-lg leading-relaxed">
          Girls Degree College is dedicated to providing quality higher education
          for young women. Our mission is to empower students with knowledge,
          skills, and values that prepare them for successful futures.
        </p>
      </section>

      {/* Courses Section */}
      <section className="py-16 px-6 md:px-20 bg-gray-50 text-center">
        <h2 className="text-3xl font-bold mb-10 text-gray-800">Our Programs</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 bg-white shadow-lg rounded-2xl">
            <h3 className="text-xl font-semibold mb-3">Bachelor of Science</h3>
            <p className="text-gray-600">
              Modern labs and expert faculty for future scientists.
            </p>
          </div>
          <div className="p-6 bg-white shadow-lg rounded-2xl">
            <h3 className="text-xl font-semibold mb-3">Bachelor of Arts</h3>
            <p className="text-gray-600">
              Learn literature, social sciences, and humanities with depth.
            </p>
          </div>
          <div className="p-6 bg-white shadow-lg rounded-2xl">
            <h3 className="text-xl font-semibold mb-3">Bachelor of Commerce</h3>
            <p className="text-gray-600">
              Build skills for business, accounting, and entrepreneurship.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white text-center py-6 mt-auto">
        <p>© 2025 Girls Degree College. All Rights Reserved.</p>
      </footer>
    </main>
  );
}
