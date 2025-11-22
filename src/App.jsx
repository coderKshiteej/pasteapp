import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Nav from "./components/Nav";
import Home from "./components/Home";
import Paste from "./components/Paste";
import Singlepaste from "./components/Singlepaste";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <div>
          <Nav />
          <Home />
        </div>
      ),
    },
    {
      path: "/pastes",
      element: (
        <div>
          <Nav />
          <Paste />
        </div>
      ),
    },
    {
      path: "/pastes/:id",
      element: (
        <div>
          <Nav />
          <Singlepaste />
        </div>
      ),
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
