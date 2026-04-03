import type { Route } from "./+types/home";
import { LoginForm } from "./login-form";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Classroom Santeacher - inicio" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return <LoginForm />;
}
