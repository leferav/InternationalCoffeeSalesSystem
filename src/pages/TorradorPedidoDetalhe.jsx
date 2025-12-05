import { useParams } from "react-router-dom";

function TorradorPedidoDetalhe() {
    const { id } = useParams();

    const pedidoMock = {
        id,
        produtor: "Fazenda Bela Vista",
        data: "11/12/2025",
        status: "Pendente pagamento",
        itens: [
            {
                lote: "Lote Serra da Mantiqueira",
                quantidadeKg: 40,
                precoKg: 38.5,
            },
        ],
    };

    const total = pedidoMock.itens.reduce(
        (acc, item) => acc + item.quantidadeKg * item.precoKg,
        0
    );

    return (
        <section>
            <h1>Pedido #{pedidoMock.id}</h1>
            <p>
                <strong>Produtor:</strong> {pedidoMock.produtor}
            </p>
            <p>
                <strong>Data:</strong> {pedidoMock.data}
            </p>
            <p>
                <strong>Status:</strong> {pedidoMock.status}
            </p>

            <h3>Itens</h3>
            <ul>
                {pedidoMock.itens.map((item, idx) => (
                    <li key={idx}>
                        {item.lote} — {item.quantidadeKg} kg x R${" "}
                        {item.precoKg.toFixed(2)}
                    </li>
                ))}
            </ul>

            <p>
                <strong>Total:</strong> R$ {total.toFixed(2)}
            </p>

            <button
                onClick={() =>
                    alert("Aqui você integraria com o gateway de pagamento.")
                }
            >
                Efetuar pagamento (mock)
            </button>
        </section>
    );
}

export default TorradorPedidoDetalhe;
