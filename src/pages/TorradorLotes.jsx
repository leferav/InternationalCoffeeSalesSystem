function TorradorLotes() {
    const lotes = [
        {
            id: 1,
            nome: "Lote Serra da Mantiqueira",
            produtor: "Fazenda Bela Vista",
            processo: "Natural",
            pontuacao: 87.5,
            precoKg: 38.5,
        },
        {
            id: 2,
            nome: "Lote Cerrado Mineiro",
            produtor: "Sítio São João",
            processo: "Honey",
            pontuacao: 86.0,
            precoKg: 36.0,
        },
    ];

    return (
        <section>
            <h1>Explorar Lotes de Café</h1>

            <div style={{ marginBottom: "1rem" }}>
                <h3>Filtros (mock)</h3>
                <input placeholder="Buscar por nome, produtor, origem..." />
            </div>

            <div
                style={{
                    display: "grid",
                    gap: "1rem",
                    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
                }}
            >
                {lotes.map((lote) => (
                    <div
                        key={lote.id}
                        style={{ border: "1px solid #ddd", padding: "0.75rem" }}
                    >
                        <h3>{lote.nome}</h3>
                        <p>
                            <strong>Produtor:</strong> {lote.produtor}
                        </p>
                        <p>
                            <strong>Processo:</strong> {lote.processo}
                        </p>
                        <p>
                            <strong>Pontuação:</strong> {lote.pontuacao}
                        </p>
                        <p>
                            <strong>Preço/kg:</strong> R$ {lote.precoKg.toFixed(2)}
                        </p>
                        <button>Ver detalhes (futuro)</button>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default TorradorLotes;
