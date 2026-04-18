import {
  index,
  layout,
  route,
  type RouteConfig,
} from "@react-router/dev/routes";

export default [
  layout("layouts/Sidebar.tsx", [
    index("routes/Home.tsx"),
    route("contacts/:contactId", "routes/Contact.tsx"),
  ]),
  route("about", "routes/About.tsx"),
] satisfies RouteConfig;
