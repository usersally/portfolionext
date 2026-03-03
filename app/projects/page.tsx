import Image from "next/image";

export default function Projects() {
  return (
    <div className="min-h-screen px-8 py-16">
      <h1 className="text-3xl font-bold mb-10 text-center bg-pink-200 rounded-2xl w-100 ml-120">
        My Projects
      </h1>

      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {/* Project 1 */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <Image
            src="/project.png"
            alt="Project screenshot"
            width={800}
            height={500}
            className="rounded-lg w-full"
          />
          <h2 className="text-xl font-semibold mt-4">WheelsDeal </h2>
          <p className="text-gray-400">find your dream car</p>
        </div>

        {/* Project 2 */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <Image
            src="/project2.png"
            alt="Project screenshot"
            width={800}
            height={500}
            className="rounded-lg w-full"
          />
          <h2 className="text-xl font-semibold mt-4">Flower Shop Website</h2>
          <p className="text-gray-400">Explore best flowers in the country</p>
        </div>
      </div>
    </div>
  );
}
