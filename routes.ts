import { createBrowserRouter } from "react-router";
import Layout from "./Layout";
import LearningPath from "./LearningPath";
import Quiz from "./Quiz";
import Profile from "./Profile";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: LearningPath },
      { path: "quiz", Component: Quiz },
      { path: "profile", Component: Profile },
    ],
  },
]);
