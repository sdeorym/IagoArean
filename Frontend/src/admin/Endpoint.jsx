
import { useState } from "react";
import { useParams } from "react-router-dom";
import { useData } from "../context/DataContext";
import { Link } from "react-router-dom";
import Muestra from "@admin/Muestra";
import arrow from '@assets/la.png';
import addition from "@assets/add.png";
import Button from "@components/Button";
import Modal from "@components/Modal";
import FormModal from "@admin/FormModal";

function Endpoint() {
    const [isSelected, setIsSelected] = useState(null);
    const [isPut, setIsPut] = useState(null);
    const [aEliminar, setAEliminar] = useState(null);
    const { endpoint } = useParams();
    const { data } = useData();

    const field = {
        categorias: { key: "categorias", title: "Categorías" },
        proyectos: { key: "proyectos",  title: "Proyectos" },
        imagenes: { key: "imagenes",   title: "Imágenes" },
    };
    const titre = field[endpoint]?.title;
    const campos = {
        categorias: (data ?? []).map((cat) => ({ id: cat.id, title: cat.title, image: cat.image, alt: cat.alt })),
        proyectos: (data ?? []).flatMap((cat) => (cat.projects ?? []).map((pry) => ({ id: pry.id, title: pry.name, situation: pry.situation, categoria: cat.id }))),
        imagenes: (data ?? []).flatMap((cat) => (cat.projects ?? []).flatMap((pry) => (pry.contents ?? []).map((imgn) => ({ id: imgn.id, image: imgn.src, alt: imgn.alt, video: imgn.video, proyecto: pry.id })))),
    };
    console.log("Estamos en Endpoint", data);
    const cerrar = () => { setIsSelected(false); setIsPut(null); };
    return (
        <section>
            <span className="adminTitle">
                <Link to="/"><img src={arrow} alt="Volver a admin"></img></Link>
                <h2>{titre}</h2>
                <Button type="button" classname="button_crud" text={<img src={addition} alt="Añadir" className="ajoutance"></img>} onClick={() => setIsSelected(true)} />                
            </span>

            <Muestra 
                classname = {(titre == "Proyectos") ? "muestra lista" : "muestra thumbnail"}
                content = {campos[endpoint]}
                name={titre}
                position = {(titre == "Proyectos") ? "beside" : "below"}
                onUpdate={setIsPut}
                onDelete={setAEliminar}
            />
            {(isSelected || isPut != null) && (
                <Modal 
                    opened={(isSelected || isPut != null)} 
                    onClose={cerrar}
                    content={<FormModal content={isPut} modifiable={cerrar} location={endpoint} titre={titre} />} />
            )}
            {aEliminar && (
                <Modal 
                    opened={(aEliminar !== null)} 
                    onClose={() => setAEliminar(null)}
                    content={aEliminar && <FormModal eliminar={aEliminar} deletable={setAEliminar} location={endpoint} titre={titre} />}>
                </Modal>
            )}
        </section>
    )
}

export default Endpoint