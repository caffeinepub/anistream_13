import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import Footer from "./components/Footer";
import Header from "./components/Header";
import AdminDashboard from "./pages/AdminDashboard";
import AnimeDetailPage from "./pages/AnimeDetailPage";
import EpisodeFormPage from "./pages/EpisodeFormPage";
import HomePage from "./pages/HomePage";
import SeriesFormPage from "./pages/SeriesFormPage";
import WatchPage from "./pages/WatchPage";

const rootRoute = createRootRoute({
  component: () => (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <Outlet />
      <Footer />
      <Toaster />
    </div>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const animeDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/anime/$id",
  component: AnimeDetailPage,
});

const watchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/watch/$seriesId/$episodeId",
  component: WatchPage,
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: AdminDashboard,
});

const seriesNewRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/series/new",
  component: SeriesFormPage,
});

const seriesEditRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/series/$id/edit",
  component: SeriesFormPage,
});

const episodeNewRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/episodes/new",
  component: EpisodeFormPage,
});

const episodeEditRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/episodes/$id/edit",
  component: EpisodeFormPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  animeDetailRoute,
  watchRoute,
  adminRoute,
  seriesNewRoute,
  seriesEditRoute,
  episodeNewRoute,
  episodeEditRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
