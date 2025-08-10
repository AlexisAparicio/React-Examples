import { useState } from 'react';
const ToggleButton = ()=>{
    const [isActive, setIsActive] = useState(false);

    return (
        <button onClick={()=>setIsActive(!isActive)}>{isActive ? "El boton esta activo" : "El boton esta inactivo"}
        </button>
        
    )
}

export default ToggleButton;