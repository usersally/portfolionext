import Image from "next/image";

export default function Page() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <Image
        src="https://img.freepik.com/premium-vector/software-developer-vector-illustration-communication-technology-cyber-security_1249867-5464.jpg?semt=ais_rp_progressive&w=740&q=80"
        alt="my pict"
        width={150}
        height={150}
        className="rounded-full shadow-lg"
      />

      <h1 className="text-4xl font-bold mt-6 bg-pink-200 rounded-2xl ">
        Hello, I am Sally 👩‍💻
      </h1>

      <p className="text-gray-600 mt-2">Full Stack Developer</p>
    </main>
  );
}
