import { Link } from "react-router-dom";
import { useLanguage } from "../LanguageContext.jsx";

const labels = {
    pt: {
        home: "Início",
        explore: "Explorar Cafés",
        login: "Login",
        signup: "Cadastro",
        brand: "Café Hub",
    },
    en: {
        home: "Home",
        explore: "Explore Coffees",
        login: "Login",
        signup: "Sign up",
        brand: "Coffee Hub",
    },
};

function Navbar() {
    const { lang, setLang } = useLanguage();
    const t = labels[lang];

    const navStyle = {
        display: "flex",
        padding: "0.75rem 1.5rem",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: "1px solid #ddd",
        marginBottom: "1rem",
        backgroundColor: "#fff",
    };

    const linksStyle = {
        display: "flex",
        gap: "1rem",
        fontSize: "0.95rem",
        alignItems: "center",
    };

    return (
        <nav style={navStyle}>
            <Link to="/" style={{ fontWeight: "bold", fontSize: "1.1rem" }}>
                {t.brand}
            </Link>

            <div style={linksStyle}>
                <Link to="/">{t.home}</Link>
                <Link to="/torrador/lotes">{t.explore}</Link>
                <Link to="/login">{t.login}</Link>
                <Link to="/cadastro">{t.signup}</Link>

                {/* Seletor de idioma */}
                <select
                    value={lang}
                    onChange={(e) => setLang(e.target.value)}
                    style={{ padding: "0.25rem" }}
                >
                    <option value="pt">PT</option>
                    <option value="en">EN</option>
                </select>
            </div>
        </nav>
    );
}

export default Navbar;
