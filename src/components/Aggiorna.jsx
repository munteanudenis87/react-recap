import { useState, useEffect } from "react";

function Aggiorna() {
    const [contenuto, setContenuto] = useState('Esempio di contenuto')
    const [isLoading, setIsLoadeing] = useState(true);

    const stopLoading = () => {
        setIsLoadeing(false);
    }

    const aggiornaContenuto = () => {
        setContenuto(`Contenuto generato: ${Math.floor(Math.random() * 12) + 1}`);
        if (isLoading === true) {
            stopLoading(false);
        }
    }
    return (
        <section className="col-8 aggiorna">
            <h1>Aggiorna testo</h1>
            {isLoading &&
                <div className="loader">
                    <div className="spinner"></div>
                    <div className="spinner"></div>
                    <div className="spinner"></div>
                </div>
                }
            <p>{contenuto}</p>
            <button className="btn btn-info" onClick={aggiornaContenuto}>Aggiorna testo</button>
        </section>
    )
}

export default Aggiorna