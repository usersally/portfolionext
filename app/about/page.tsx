export default function About() {
  return (
    <div className="min-h-screen px-8 py-16 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">About Me</h1>

      <p className="text-gray-700 leading-relaxed">
        I am a Full Stack Developer trained at GOMYCODE. I build scalable web
        applications using Next.js, React, Node.js, and MongoDB.
      </p>

      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-3">Skills</h2>
        <ul className="grid grid-cols-2 gap-3 ">
          <li className="shadow p-3 rounded bg-pink-100">Next.js</li>
          <li className="shadow p-3 rounded bg-pink-100">React</li>
          <li className="shadow p-3 rounded bg-pink-100">Node.js</li>
          <li className="shadow p-3 rounded bg-pink-100">MongoDB</li>
          <li className="shadow p-3 rounded bg-pink-100">Typescript</li>
          <li className="shadow p-3 rounded bg-pink-100">JavaScript</li>
        </ul>
      </div>
    </div>
  );
}
