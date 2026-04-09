import { createBrowserRouter } from "react-router";
import { Root } from "./root";
import { HomePage } from "./pages/home";
import { HistoryPage } from "./pages/history";
import { StationsPage } from "./pages/stations";
import { ComparePage } from "./pages/compare";
import { TipsPage } from "./pages/tips";
import { SettingsPage } from "./pages/settings";
import { LoginPage } from "./pages/login";
import { SignupPage } from "./pages/signup";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    path: "/signup",
    Component: SignupPage,
  },
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        Component: HomePage,
      },
      {
        path: "history",
        Component: HistoryPage,
      },
      {
        path: "stations",
        Component: StationsPage,
      },
      {
        path: "compare",
        Component: ComparePage,
      },
      {
        path: "tips",
        Component: TipsPage,
      },
      {
        path: "settings",
        Component: SettingsPage,
      },
    ],
  },
]);
