import type { Route } from "./+types/classroom";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Classroom Santeacher" },
    { name: "description", content: "Classroom Dashboard" },
  ];
}

export default function Classroom() {
  return (
    <div className="p-5 min-h-screen bg-neutral-950 text-white">
      <div className="text-center">
        <h1 className="flex justify-center items-center rounded-lg text-4xl font-bold mb-4 h-24 bg-gradient-to-r from-cyan-500 to-blue-500">Programacion Basica</h1>
        <p className="text-neutral-400">Bienvenido a tu classroom :3</p>
      </div>
    </div>
  );
}
