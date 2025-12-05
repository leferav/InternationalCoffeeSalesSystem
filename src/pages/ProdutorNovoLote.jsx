function ProdutorNovoLote() {
    return (
        <section style={{ maxWidth: "600px" }}>
            <h1>Novo Lote de Café</h1>

            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    alert("Aqui você vai salvar o novo lote (futuro backend).");
                }}
            >
                <div style={{ marginBottom: "0.75rem" }}>
                    <label>Nome do lote</label>
                    <input type="text" required style={{ width: "100%" }} />
                </div>

                <div style={{ marginBottom: "0.75rem" }}>
                    <label>Safra</label>
                    <input type="number" style={{ width: "100%" }} />
                </div>

                <div style={{ marginBottom: "0.75rem" }}>
                    <label>Variedade</label>
                    <input type="text" style={{ width: "100%" }} />
                </div>

                <div style={{ marginBottom: "0.75rem" }}>
                    <label>Processo</label>
                    <select style={{ width: "100%" }}>
                        <option>Natural</option>
                        <option>Honey</option>
                        <option>Lavado</option>
                    </select>
                </div>

                <div style={{ marginBottom: "0.75rem" }}>
                    <label>Altitude (m)</label>
                    <input type="number" style={{ width: "100%" }} />
                </div>

                <div style={{ marginBottom: "0.75rem" }}>
                    <label>Pontuação SCA</label>
                    <input type="number" step="0.1" style={{ width: "100%" }} />
                </div>

                <div style={{ marginBottom: "0.75rem" }}>
                    <label>Descrição sensorial</label>
                    <textarea rows={3} style={{ width: "100%" }} />
                </div>

                <div style={{ marginBottom: "0.75rem" }}>
                    <label>Preço por kg (R$)</label>
                    <input type="number" step="0.01" required style={{ width: "100%" }} />
                </div>

                <div style={{ marginBottom: "0.75rem" }}>
                    <label>Quantidade total (kg)</label>
                    <input type="number" step="0.1" required style={{ width: "100%" }} />
                </div>

                <button type="submit">Salvar lote</button>
            </form>
        </section>
    );
}

export default ProdutorNovoLote;
