import { useState } from "react";

function Counter() {
    const [counter, setCounter] = useState(0);
    function increment() {
        setCounter(counter + 1);
    }
    function decrement() {
        if(counter > 0){
            setCounter((counter) => counter - 1);
        }
    }

    return (
        <section className="col-8 counter">
            <h1>Counter</h1>
            <p>Counter: {counter}</p>
            <button className="btn btn-success counter-btn" onClick={increment}>
                Counter +
            </button>
            <button className="btn btn-warning counter-btn" onClick={decrement}>Counter -</button>
        </section>
    )
}
export default Counter