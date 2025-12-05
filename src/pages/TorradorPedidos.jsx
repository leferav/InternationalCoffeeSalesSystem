import { Link } from "react-router-dom";

function TorradorPedidos() {
    const pedidos = [
        {
            id: 201,
            data: "11/12/2025",
            produtor: "Fazenda Bela Vista",
            valor: 1500,
            status: "Pendente pagamento",
        },
        {
            id: 202,
            data: "05/12/2025",
            produtor: "Sítio São João",
            valor: 2800,
            status: "Enviado",
        },
    ];

    return (
        <section>
            <h1>Meus Pedidos</h1>

            <table border="1" cellPadding="6" cellSpacing="0">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Data</th>
                        <th>Produtor</th>
                        <th>Valor total</th>
                        <th>Status</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {pedidos.map((p) => (
                        <tr key={p.id}>
                            <td>{p.id}</td>
                            <td>{p.data}</td>
                            <td>{p.produtor}</td>
                            <td>R$ {p.valor.toFixed(2)}</td>
                            <td>{p.status}</td>
                            <td>
                                <Link to={`/torrador/pedidos/${p.id}`}>Ver</Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );
}

export default TorradorPedidos;
