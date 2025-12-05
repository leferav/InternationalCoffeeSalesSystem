function ProdutorPedidos() {
    const pedidos = [
        {
            id: 101,
            data: "10/12/2025",
            torrador: "Torrefação Horizonte",
            valor: 4200.5,
            status: "Pendente",
        },
        {
            id: 102,
            data: "08/12/2025",
            torrador: "Café do Centro",
            valor: 2100,
            status: "Confirmado",
        },
    ];

    return (
        <section>
            <h1>Pedidos Recebidos</h1>

            <table border="1" cellPadding="6" cellSpacing="0">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Data</th>
                        <th>Torrador</th>
                        <th>Valor total</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {pedidos.map((p) => (
                        <tr key={p.id}>
                            <td>{p.id}</td>
                            <td>{p.data}</td>
                            <td>{p.torrador}</td>
                            <td>R$ {p.valor.toFixed(2)}</td>
                            <td>{p.status}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );
}

export default ProdutorPedidos;
