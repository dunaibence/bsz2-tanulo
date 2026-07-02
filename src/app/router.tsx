import { createBrowserRouter } from "react-router-dom";
import { AppLayout } from "./AppLayout";
import { Home } from "../routes/Home";
import { NotFound } from "../routes/NotFound";
import { LearnList } from "../features/learn/LearnList";
import { TopicDetail } from "../features/learn/TopicDetail";
import { PracticePage } from "../features/practice/PracticePage";
import { ExamPaper } from "../features/exam/ExamPaper";

// A basename a Vite `base` értékéből jön (záró perjel nélkül),
// így a GitHub Pages /bsz2-tanulo/ alútvonalán is jól működik a routing.
const basename = import.meta.env.BASE_URL.replace(/\/$/, "");

export const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <AppLayout />,
      children: [
        { index: true, element: <Home /> },
        { path: "tanulas", element: <LearnList /> },
        { path: "tanulas/:id", element: <TopicDetail /> },
        { path: "gyakorlas", element: <PracticePage /> },
        { path: "vizsgalap", element: <ExamPaper /> },
        { path: "*", element: <NotFound /> },
      ],
    },
  ],
  { basename },
);
