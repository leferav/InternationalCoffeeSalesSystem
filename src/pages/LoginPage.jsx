function LoginPage() {
    return (
        <section style={{ maxWidth: "400px" }}>
            <h1>Login</h1>
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    alert("Aqui você vai integrar com o backend futuramente.");
                }}
            >
                <div style={{ marginBottom: "1rem" }}>
                    <label>Email</label>
                    <input type="email" required style={{ width: "100%" }} />
                </div>

                <div style={{ marginBottom: "1rem" }}>
                    <label>Senha</label>
                    <input type="password" required style={{ width: "100%" }} />
                </div>

                <button type="submit">Entrar</button>
            </form>
        </section>
    );
}

export default LoginPage;
