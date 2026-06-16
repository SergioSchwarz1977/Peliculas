import { Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Inicio } from "./components/Inicio";
import { MovieListContainer } from "./components/MovieListContainer";
import { Destacadas } from "./components/Destacadas";
import { DetalleMovie } from "./components/DetalleMovie";

function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Inicio />} />
          <Route path="/peliculas" element={<MovieListContainer/>} />
          <Route path="/destacadas" element={<Destacadas />} />
          <Route path="/detalle/:id" element={<DetalleMovie />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
