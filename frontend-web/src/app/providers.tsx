import { RouterProvider } from "react-router-dom";
import router from "./routes";

function Providers() {
  return <RouterProvider router={router} />;
}

export default Providers;
