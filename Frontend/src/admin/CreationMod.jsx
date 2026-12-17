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
            dataToSend.append(formData.categoria);
            dataToSend.append(formData.project);
            dataToSend.append(formData.situation);
            whereTo = "/project"

        } else if (location === "categorias") {
            const title = formData.category ?? content?.title;
            const alt   = formData.altext   ?? content?.alt;
            const slug  = title.toLowerCase().replace(/\s+/g, "");
            console.log(slug);

            dataToSend.append("title", formData.category);
            dataToSend.append("slug", slug);
            dataToSend.append("alt", formData.altext);

            // For a file array:
            images.forEach((image) => {
                dataToSend.append('image', image.file);
            });   
            whereTo = edition ? `/admin/category/${content.id}` : "/admin/category";
            console.log("Hola, estoy en CreationMod y estos son tus datos", dataToSend);
        } else {
            const imago = images.map(item => item);
            setFormData(prev => ({...prev, imago}));
            const dataToSend = {proyecto: formData.proyecto, image: formData.imago, alt: formData.altext, video: formData.video, videourl: formData.videoUrl};
            whereTo = "/content"
        }
        
        try {
            console.log("INICIO FETCH");
            const response = await fetch(whereTo, {
              
                method: edition? 'PUT' : 'POST',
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