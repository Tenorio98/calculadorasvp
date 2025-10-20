import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import SimuladorContracheque from "./pages/SimuladorContracheque";
import CalculadoraSaquesAtrasados from "./pages/CalculadoraSaquesAtrasados";
import EmBreve from "./pages/EmBreve";
import NotFound from "./pages/NotFound";
import { Toaster } from "@/components/ui/Toaster";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Navigate to="/home" replace /> },
      { path: "home", element: <Home /> },
      { path: "simulador-contracheque", element: <SimuladorContracheque /> },
      { path: "calculadora-saques-atrasados", element: <CalculadoraSaquesAtrasados /> },
      { path: "em-breve", element: <EmBreve /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster />
    </>
  );
}

export default App;