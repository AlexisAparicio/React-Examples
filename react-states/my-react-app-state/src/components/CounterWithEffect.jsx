import { useState, useEffect } from 'react';

const CounterWithEffect = () =>{
const [count, setCount] = useState(0);
useEffect(() => {console.log(`El contador cambió a: ${count}` )},[count])

return (
    <section>
        <p>El contador esta en: {count}</p>
        <button onClick={() => setCount(count + 1)}>Da click para sumar</button>
        <p>El contador se ha actualizado {count} veces.</p>
        </section>
)
}

export default CounterWithEffect;