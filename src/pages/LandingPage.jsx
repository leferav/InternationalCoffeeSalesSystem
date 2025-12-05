import { Link } from "react-router-dom";
import { useLanguage } from "../LanguageContext.jsx";

const texts = {
    pt: {
        title: "O hub comercial do café especial",
        subtitle:
            "Conectamos produtores e torradores independentes para descobrir, comercializar e gerenciar café on-line.",
        btnProducer: "Sou Produtor",
        btnRoaster: "Sou Torrador",
        howItWorks: "Como funciona",
        steps: [
            "Produtores cadastram lotes de café verde.",
            "Torradores exploram e filtram lotes ideais.",
            "Negociação, pedidos e gestão em um só lugar.",
        ],
    },
    en: {
        title: "The specialty coffee trade hub",
        subtitle:
            "We connect independent growers and roasters to discover, trade and manage coffee online.",
        btnProducer: "I'm a Producer",
        btnRoaster: "I'm a Roaster",
        howItWorks: "How it works",
        steps: [
            "Producers register green coffee lots.",
            "Roasters explore, filter and find ideal lots.",
            "Negotiation, orders and management in one place.",
        ],
    },
};

function LandingPage() {
    const { lang } = useLanguage();
    const t = texts[lang];

    return (
        <section>
            <h1>{t.title}</h1>
            <p>{t.subtitle}</p>

            <div style={{ marginTop: "1.5rem", display: "flex", gap: "1rem" }}>
                <Link to="/cadastro?tipo=produtor">
                    <button>{t.btnProducer}</button>
                </Link>
                <Link to="/cadastro?tipo=torrador">
                    <button>{t.btnRoaster}</button>
                </Link>
            </div>

            <section style={{ marginTop: "2rem" }}>
                <h2>{t.howItWorks}</h2>
                <ol>
                    {t.steps.map((step, idx) => (
                        <li key={idx}>{step}</li>
                    ))}
                </ol>
            </section>
        </section>
    );
}

export default LandingPage;
