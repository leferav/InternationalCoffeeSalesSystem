import { Link } from "react-router-dom";

function ProdutorLotes() {
    const lotes = [
        {
            id: 1,
            nome: "Lote Serra da Mantiqueira",
            safra: 2024,
            variedade: "Catuaí",
            precoKg: 38.5,
            disponivelKg: 120,
        },
        {
            id: 2,
            nome: "Lote Cerrado Mineiro",
            safra: 2023,
            variedade: "Mundo Novo",
            precoKg: 35.0,
            disponivelKg: 80,
        },
    ];

    return (
        <section>
            <h1>Meus Lotes</h1>
            <Link to="/produtor/lotes/novo">
                <button style={{ margin: "1rem 0" }}>+ Novo lote</button>
            </Link>

            <table border="1" cellPadding="6" cellSpacing="0">
                <thead>
                    <tr>
                        <th>Nome</th>
                        <th>Safra</th>
                        <th>Variedade</th>
                        <th>Preço/kg</th>
                        <th>Disponível (kg)</th>
                    </tr>
                </thead>
                <tbody>
                    {lotes.map((lote) => (
                        <tr key={lote.id}>
                            <td>{lote.nome}</td>
                            <td>{lote.safra}</td>
                            <td>{lote.variedade}</td>
                            <td>R$ {lote.precoKg.toFixed(2)}</td>
                            <td>{lote.disponivelKg}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );
}

export default ProdutorLotes;
