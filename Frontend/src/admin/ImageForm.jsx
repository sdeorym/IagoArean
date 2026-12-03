import { useState } from "react";
import '@styles/Admin.css';
import ImageUploader from "@admin/ImageUploader";

function CommonForm({content, location}) {
    const [video, setVideo] = useState(false);
    
    return(
        <>  
            {location != "imagenes" ? 
                <>
                    <div className="textbox">
                        <label htmlFor="category">Categoría</label>
                        <input type="text" id="category" name="category" placeholder={content.title} required />
                    </div>
                    <div className="textbox">
                        <ImageUploader />
                    </div> 
                    <div className="textbox">
                        <label htmlFor="altext">Texto alternativo de la imagen</label>
                        <input type="text" id="altext" name="altext" placeholder={content.alt} required />
                    </div>
                </>
                 : 
                <>
                    <div className="twoButts">
                        <input type="checkbox" id="video" checked={video} onChange={(e) => setVideo(e.target.checked)}/>
                        <label htmlFor="video">Es un vídeo</label>                        
                    </div>                    
                    {video ? (
                        <div className="textbox">
                            <label htmlFor="videoUrl">Enlace del vídeo</label>
                            <input type="text" id="videoUrl" name="videoUrl" />
                        </div>
                    ) :
                    (   
                        <>
                            <div className="textbox">
                                <ImageUploader />
                            </div> 
                            <div className="textbox">
                                <label htmlFor="altext">Texto alternativo de la imagen</label>
                                <input type="text" id="altext" name="altext" placeholder={content.alt} required />
                            </div>
                        </>
                    )}
                </>}                                   
        </>
    )}

export default CommonForm