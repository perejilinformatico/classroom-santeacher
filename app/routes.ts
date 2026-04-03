import { type RouteConfig, route, index } from "@react-router/dev/routes";

export default [
  // The home/index route
  index("./routes/home.tsx"),

  // A standard named route
  route("classroom", "./routes/classroom.tsx"),
] satisfies RouteConfig;