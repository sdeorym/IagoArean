import { useState, useRef } from "react";
import { useData } from "../context/DataContext";
import Button from "@components/Button";
import ImageForm from "@admin/ImageForm";
import CommonForm from "@admin/CommonForm";

function CreationMod({content, modifiable, location, titre}) {
    const { refresh } = useData();
    const formRef = useRef(null);
    const [formData, setFormData] = useState({});
    const [images, setImages] = useState([]);
    let whereTo ="";
    
    const handleSubmit = async (e) => {
        const edition = Boolean(content?.id);
        e.preventDefault();
        const dataToSend = new FormData();
        if (location === "proyectos") {
            const categoria = formData.categoria ?? content?.categoria;
            if (!categoria) {
                alert("Elige una categoría");
                return;
            }
            const name = formData.project ?? content?.title;
            const situation = formData.situation ?? content?.situation;
            dataToSend.append("categoria", categoria);
            dataToSend.append("name", name);
            dataToSend.append("situation", situation);
            whereTo = "/project"
            whereTo = edition ? `/admin/project/${content.id}` : "/admin/project";

        } else if (location === "categorias") {
            const title = formData.category ?? content?.title;
            const alt   = formData.altext   ?? content?.alt;
            const slug  = title.toLowerCase().replace(/\s+/g, "");

            dataToSend.append("title", title);
            dataToSend.append("slug", slug);
            dataToSend.append("alt", alt);

            // For a file array:
            images.forEach((image) => {
                dataToSend.append('image', image.file);
            });   
            whereTo = edition ? `/admin/category/${content.id}` : "/admin/category";
        } else {
            const proyecto = formData.proyecto ?? content?.proyecto;
            if (!proyecto) {
                alert("Elige un proyecto");
                return;
            }
            dataToSend.append("proyecto", proyecto);
            const video = formData.video ?? Boolean(content?.video);
            dataToSend.append("video", video);
            if (video) {
                const src = formData.videoUrl ?? content?.src;
                dataToSend.append("src", src);
            } else {
                if (content?.video && images.length === 0) {
                    alert("Sube una imagen");
                    return;
                }
                images.forEach((image) => {
                    dataToSend.append('image', image.file);
                });
                const alt = formData.altext ?? content?.altext;
                dataToSend.append("alt", alt);
            }
            whereTo = edition ? `/admin/content/${content.id}` : "/admin/content";
        }
        
        try {
            const response = await fetch(whereTo, {
              
                method: edition ? 'PUT' : 'POST',
                /*headers: {
                },*/
                body: dataToSend
                // OJO: Hay que cambiar la nota del endpoint en swagger y ver los campos que 
                // se mandan y ver qué se hace con el update
            });
          
            if (!response.ok) {
                const text = await response.text();
                console.log("ERROR: ", response.status);
                throw new Error(`Hay envío, pero no registro: ${response.status}`);
            }
            console.log("RESPONSE RECIBIDO");
            console.log("STATUS:", response.status);
            const result = await response.json();
            alert("Contenido enviado");
            formRef.current.reset();
            setFormData({});
            setImages([]);
            await refresh();
            modifiable(null);
        }
        catch(error) {
            alert(`ERROR. Por favor, inténtalo más tarde.`);
        }
    }

    return (
        <>  
            <form className="userForm" ref={formRef}>
                <h2>Creación o modificación de contenido - {titre}</h2>
                {location != "proyectos" ? <ImageForm content={content} location={location} setFormData={setFormData} images={images} setImages={setImages} /> : <CommonForm content={content} setFormData={setFormData} />}
                <span>¿Quieres guardar los cambios?</span>
                <div className="twoButts">
                    <Button 
                        text="Guardar" 
                        classname="logging"                        
                        onClick={handleSubmit}
                    /> 
                    <Button 
                        text="Cancelar" 
                        classname="cancel"
                        onClick={() => modifiable(null)}
                    />   
                </div> 
            </form>       
        </>
    )
}

export default CreationMod