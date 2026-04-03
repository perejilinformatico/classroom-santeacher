import { useNavigate } from "react-router";
import { useEffect, useState } from "react";
import "../app.css";

function LoginFormContent() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/classroom");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-neutral-950 text-white" id="conteiner">
      <div className="w-full max-w-md p-8 bg-neutral-900/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-neutral-800">
        {/* Título */}
        <h1 className="text-3xl font-bold mb-2">Iniciar sesión</h1>
        <p className="text-neutral-400 mb-6">
          Accedé a el classroom de Santeacher :3
        </p>

        {/* Form visual */}
        <div className="space-y-4">
          {/* Email */}
          <div>
            <label className="text-sm text-neutral-400">Email</label>
            <input
              type="email"
              placeholder="tu@email.com"
              className="w-full mt-1 p-3 rounded-xl bg-neutral-800 border border-neutral-700 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-sm text-neutral-400">Contraseña</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full mt-1 p-3 rounded-xl bg-neutral-800 border border-neutral-700 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
            />
          </div>

          {/* Botón */}
          <button
            className="w-full py-3 mt-4 rounded-xl bg-purple-600 hover:bg-purple-500 transition font-semibold shadow-lg shadow-purple-600/30"
            onClick={handleClick}
          >
            Entrar
          </button>
        </div>
      </div>
      <div className="w-full max-w-md p-8" id="animation_img">
        <img src="/hi.png" alt="img" />
      </div>
    </div>
  );
}

export function LoginForm() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-neutral-950 text-white">
        <p>Cargando...</p>
      </div>
    );
  }

  return <LoginFormContent />;
}
