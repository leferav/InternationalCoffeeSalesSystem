import { useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";

function RegisterPage() {
    const [searchParams] = useSearchParams();
    const initialTipo = searchParams.get("tipo") || "produtor";

    const [tipo, setTipo] = useState(initialTipo);

    useEffect(() => {
        const paramTipo = searchParams.get("tipo");
        if (paramTipo) setTipo(paramTipo);
    }, [searchParams]);

    return (
        <section style={{ maxWidth: "500px" }}>
            <h1>Cadastro</h1>

            <div style={{ marginBottom: "1rem", display: "flex", gap: "1rem" }}>
                <button
                    type="button"
                    onClick={() => setTipo("produtor")}
                    style={{
                        backgroundColor: tipo === "produtor" ? "#ddd" : "transparent",
                    }}
                >
                    Produtor
                </button>
                <button
                    type="button"
                    onClick={() => setTipo("torrador")}
                    style={{
                        backgroundColor: tipo === "torrador" ? "#ddd" : "transparent",
                    }}
                >
                    Torrador
                </button>
            </div>

            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    alert(`Cadastro de ${tipo} enviado (mock).`);
                }}
            >
                <div style={{ marginBottom: "0.75rem" }}>
                    <label>Nome</label>
                    <input type="text" required style={{ width: "100%" }} />
                </div>

                <div style={{ marginBottom: "0.75rem" }}>
                    <label>Email</label>
                    <input type="email" required style={{ width: "100%" }} />
                </div>

                <div style={{ marginBottom: "0.75rem" }}>
                    <label>Senha</label>
                    <input type="password" required style={{ width: "100%" }} />
                </div>

                <div style={{ marginBottom: "0.75rem" }}>
                    <label>Documento (CPF/CNPJ)</label>
                    <input type="text" style={{ width: "100%" }} />
                </div>

                <div style={{ marginBottom: "0.75rem" }}>
                    <label>Cidade</label>
                    <input type="text" style={{ width: "100%" }} />
                </div>

                <div style={{ marginBottom: "0.75rem" }}>
                    <label>Estado</label>
                    <input type="text" style={{ width: "100%" }} />
                </div>

                <div style={{ marginBottom: "0.75rem" }}>
                    <label>País</label>
                    <input type="text" style={{ width: "100%" }} />
                </div>

                <div style={{ marginBottom: "0.75rem" }}>
                    <label>Bio</label>
                    <textarea rows={3} style={{ width: "100%" }} />
                </div>

                <button type="submit">Criar conta como {tipo}</button>
            </form>
        </section>
    );
}

export default RegisterPage;
