
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import CartiPage from "./pages/CartiPage.jsx";
import CarteDetaliuPage from "./pages/CarteDetaliuPage.jsx";
import DesprePage from "./pages/DesprePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<CartiPage />} />
        <Route path="/carti/:id" element={<CarteDetaliuPage />} />
        <Route path="/despre" element={<DesprePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
