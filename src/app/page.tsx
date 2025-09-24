import Image from "next/image";

export default function HomePage() {
  return (
    <main className="p-6 text-center space-y-12">
      {/* Hero Section */}
      <section>
        <h1 className="mb-4 text-3xl font-bold">Welcome to EduLearn</h1>
        <Image 
          src="/study.jpg" 
          alt="Students studying" 
          width={500} 
          height={300} 
          className="mx-auto rounded-xl shadow-lg"
        />
        <p className="mt-4">
          EduLearn ek online education platform hai jo students ko easy learning provide karta hai.
        </p>
      </section>

      {/* About Section */}
      <section id="about" className="p-6 bg-gray-100 rounded-xl shadow">
        <h2 className="mb-2 text-2xl font-bold">About Us</h2>
        <p>
          Hum students ke liye free aur simple tutorials banate hain jisse woh ghar baithe seekh saken.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="p-6 bg-gray-100 rounded-xl shadow">
        <h2 className="mb-2 text-2xl font-bold">Contact Us</h2>
        <p>Email: support@edulearn.com</p>
        <p>Phone: +92 300 1234567</p>
      </section>
    </main>
  );
}
