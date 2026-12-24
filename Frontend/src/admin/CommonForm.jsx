import '@styles/Admin.css';
import Select from "@components/Select";
import { useState } from "react";
import { useData } from "../context/DataContext";

function CommonForm({content, setFormData}) {
    const { data } = useData();
    const categ = data?.map((cat) => ({
      id: cat.id,
      title: cat.title
    })) ?? [];
    const handleChange = (name, value) => {
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };
    
    return(
        <>
            <Select stacks = {Array.from(categ)} htmlfor="categoria" name="categoria" campo="categoría" onChange={value => handleChange("categoria", value)} />
            <div className="textbox">
                <label htmlFor="project">Proyecto</label>
                <input type="text" id="proyecto" name="project" placeholder={content?.title} onBlur={e => handleChange(e.target.name, e.target.value)} required />
            </div>
            <div className="textbox">
                <label htmlFor="situation">Detalle</label>
                <input type="text" id="situation" name="situation" placeholder={content?.situation} onBlur={e => handleChange(e.target.name, e.target.value)} required />
            </div>                         
        </>
    )
}

export default CommonForm