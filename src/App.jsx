import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Header from "./components/header/Header";
import Top from "./components/top/Top";
import Cost from "./components/cost/Cost";
import Work from "./components/work/Work";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <Header />
        <Top />
        <Cost />
        <Work />
      </>
    ),
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
