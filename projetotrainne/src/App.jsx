import Header from "./componentes/Header/Header";
import Footer from "./componentes/Footer/Footer";
import Home from "./componentes/Home/Home";
import FilmeDetalhes from "./componentes/FilmeDetalhes/FilmeDetalhes";
import AboutUs from "./componentes/AboutUs/AboutUs";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <div className="App">
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/filme/:id" element={<FilmeDetalhes />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
