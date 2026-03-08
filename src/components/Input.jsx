import { useState } from "react";

function Input() {
    const [contenuto, setContenuto] = useState('')
    const [content, setContent] = useState({
        n1: "Valore di n1",
        n2: "Valore di n2"
    })
    function aggiornaInput(evento) {
        setContent((informazioni) => ({
            ...informazioni,
            [evento.target.name]: evento.target.value
        }))
    }

    return(
        <section className="col-8 input-reattivo">
            <h1>Input reattivo</h1>
            <div>
                <p>{contenuto}</p>
                <input
                    type="text"
                    onChange={(e) => { setContenuto(e.target.value) }}
                    value={contenuto}
                />
            </div>
            <hr />
            <form>
                <p>{content.n1}</p>
                <input
                    type="text" 
                    onChange={aggiornaInput}
                    value={content.n1} 
                    name="n1"   
                />
                <p>{content.n2}</p>
                <input
                    type="text" 
                    onChange={aggiornaInput}
                    value={content.n2}
                    name="n2"    
                />
            </form>
        </section>
    )
}

export default Input
