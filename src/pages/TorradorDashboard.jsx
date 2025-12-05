import { Link } from "react-router-dom";

function TorradorDashboard() {
    return (
        <section>
            <h1>Dashboard do Torrador</h1>
            <p>Encontre novos cafés e gerencie seus pedidos.</p>

            <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
                <Link to="/torrador/lotes">
                    <button>Explorar lotes</button>
                </Link>
                <Link to="/torrador/pedidos">
                    <button>Meus pedidos</button>
                </Link>
            </div>
        </section>
    );
}

export default TorradorDashboard;
