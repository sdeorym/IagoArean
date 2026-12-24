import { useState } from "react";

function Select({stacks, onChange, htmlfor, campo}) {
    const [stacked, setStacked] = useState("");

    const changeValue = (newValue) => {
        onChange(newValue);
        setStacked(newValue);
    };

    return (
        <div className="selector">
            <label htmlFor={htmlfor}>En qué {campo} se incluye</label>
            <select id={htmlfor} name={htmlfor} value={stacked} onChange={e => changeValue(e.target.value)}>
                <option value="" disabled>Elige una opción</option>
                {stacks.map((s) =>
                    <option key={s.id} value={s.id}>{s.title}</option>)}
            </select>
        </div>
    )
}

export default Select