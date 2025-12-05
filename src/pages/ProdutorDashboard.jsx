import { Link } from "react-router-dom";

function ProdutorDashboard() {
    return (
        <section>
            <h1>Dashboard do Produtor</h1>
            <p>Resumo rápido do que está acontecendo com seus cafés.</p>

            <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
                <Link to="/produtor/lotes">
                    <button>Ver meus lotes</button>
                </Link>
                <Link to="/produtor/pedidos">
                    <button>Ver pedidos</button>
                </Link>
            </div>
        </section>
    );
}

export default ProdutorDashboard;
