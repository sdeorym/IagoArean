import { useState } from "react";
import '@styles/Admin.css';
import ImageUploader from "@admin/ImageUploader";
import Select from "@components/Select";
import { useData } from "../context/DataContext";

function ImageForm({content, location, setFormData, images, setImages}) {
    const [video, setVideo] = useState(false);
    const { data } = useData();
    
    const pry = (data ?? []).flatMap((cat) => (cat.projects ?? []).map((pry) => ({ id: pry.id, title: pry.name, situation: pry.situation }))) ?? [];
    const handleChange = (name, value) => {
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };
    return(
        <>  
            {location != "imagenes" ? 
                <>
                    <div className="textbox">
                        <label htmlFor="category">Categoría</label>
                        <input type="text" id="category" name="category" placeholder={content?.title} onBlur={e => handleChange(e.target.name, e.target.value)} required />
                    </div>
                    <div className="textbox">
                        <ImageUploader images={images} setImages={setImages} />
                    </div> 
                    <div className="textbox">
                        <label htmlFor="altext">Texto alternativo de la imagen</label>
                        <input type="text" id="altext" name="altext" placeholder={content?.alt} onBlur={e => handleChange(e.target.name, e.target.value)} required />
                    </div>
                </>
                 : 
                <>
                    <Select stacks = {Array.from(pry)} htmlfor="pry" campo="proyecto" onChange={value => handleChange("proyecto", value)} />
                    <div className="twoButts">
                        <input type="checkbox" id="video" checked={video} onChange={(e) => {setVideo(e.target.checked); handleChange("video", e.target.checked);}} />
                        <label htmlFor="video">Es un vídeo</label>                        
                    </div>                    
                    {video ? (
                        <div className="textbox">
                            <label htmlFor="videoUrl">Enlace del vídeo</label>
                            <input type="text" id="videoUrl" name="videoUrl" onBlur={e => handleChange(e.target.name, e.target.value)} />
                        </div>
                    ) :
                    (   
                        <>
                            <div className="textbox">
                                <ImageUploader images={images} setImages={setImages} />
                            </div> 
                            <div className="textbox">
                                <label htmlFor="altext">Texto alternativo de la imagen</label>
                                <input type="text" id="altext" name="altext" placeholder={content?.alt} onBlur={e => handleChange(e.target.name, e.target.value)} required />
                            </div>
                        </>
                    )}
                </>}                                   
        </>
    )}

export default ImageForm;