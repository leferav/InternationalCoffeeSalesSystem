import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";

import LandingPage from "./pages/LandingPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";

import ProdutorDashboard from "./pages/ProdutorDashboard.jsx";
import ProdutorLotes from "./pages/ProdutorLotes.jsx";
import ProdutorNovoLote from "./pages/ProdutorNovoLote.jsx";
import ProdutorPedidos from "./pages/ProdutorPedidos.jsx";

import TorradorDashboard from "./pages/TorradorDashboard.jsx";
import TorradorLotes from "./pages/TorradorLotes.jsx";
import TorradorPedidos from "./pages/TorradorPedidos.jsx";
import TorradorPedidoDetalhe from "./pages/TorradorPedidoDetalhe.jsx";

function App() {
    return (
        <div className="app-container">
            <Navbar />
            <main style={{ padding: "1rem 2rem" }}>
                <Routes>
                    {/* Público */}
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/cadastro" element={<RegisterPage />} />

                    {/* Produtor */}
                    <Route path="/produtor/dashboard" element={<ProdutorDashboard />} />
                    <Route path="/produtor/lotes" element={<ProdutorLotes />} />
                    <Route path="/produtor/lotes/novo" element={<ProdutorNovoLote />} />
                    <Route path="/produtor/pedidos" element={<ProdutorPedidos />} />

                    {/* Torrador */}
                    <Route path="/torrador/dashboard" element={<TorradorDashboard />} />
                    <Route path="/torrador/lotes" element={<TorradorLotes />} />
                    <Route path="/torrador/pedidos" element={<TorradorPedidos />} />
                    <Route
                        path="/torrador/pedidos/:id"
                        element={<TorradorPedidoDetalhe />}
                    />

                    {/* Fallback */}
                    <Route path="*" element={<h2>Página não encontrada</h2>} />
                </Routes>
            </main>
        </div>
    );
}

export default App;
