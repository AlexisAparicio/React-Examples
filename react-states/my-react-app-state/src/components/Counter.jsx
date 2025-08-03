import { useState } from "react";

const Counter = () =>{
const [count, setCount] = useState(0);

return(
    <section>
        <p>El contador esta en :{count}</p>
        <button onClick={()=>setCount(count+1)}> da click para sumar </button>
        <button onClick={()=>setCount(count-1)}> da click para restar </button>
    </section>
)
}

export default Counter;