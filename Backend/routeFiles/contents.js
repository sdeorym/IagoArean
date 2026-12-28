import db from "../config/db.js";
import myFolder from "./dossier.js";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import multer from "multer";

let contents = [];
const __dirname = path.dirname(fileURLToPath(import.meta.url));

const storageCnt = multer.diskStorage({
    destination: async (req, file, cb) => {
        try {
            const [rows] = await db.query(
                `SELECT categories.title
                 FROM categories_projects
                 JOIN categories ON categories.id = categories_projects.categories_id
                 WHERE categories_projects.projects_id = ?`,
                [req.body.proyecto]
            );
            const dir = path.join(__dirname, "..", "public", "images", myFolder(rows[0].title));
            fs.mkdirSync(dir, { recursive: true });
            cb(null, dir);
        } catch (error) {
            cb(error);
        }
    },
    filename: (req, file, cb) => cb(null, file.originalname),
});

export const uploadCnt = multer({ storage: storageCnt });

export default async function retrieveCnt(req, res) {
    try 
        {
            categories = await db.query(
                `SELECT id, title, image, alt, slug FROM categories`);
            res.json(categories);
            
        }
    catch (error)
        {
            res.status(500).json({ 'error': error.message });
        }
};

export async function postCnt(req, res) {
    try {
        const { proyecto, video, src, alt } = req.body;

        let result;
        let rutaFinal;

        if (video === "true") {   
            rutaFinal = src;
            [result] = await db.query(
                `INSERT INTO contents (video, src) VALUES (1, ?)`,
                [src]
            );
        } else {
            const [rows] = await db.query(
                `SELECT categories.title
                FROM categories_projects
                JOIN categories ON categories.id = categories_projects.categories_id
                WHERE categories_projects.projects_id = ?`,
                [proyecto]
            );
            const folder = myFolder(rows[0].title);
            if (!req.file) {
                return res.status(400).json({ success: false, message: 'Falta la imagen' });
            }
            const imagePath = `/images/${folder}/${req.file.filename}`;
            rutaFinal = imagePath;
            [result] = await db.query(
                `INSERT INTO contents (src, alt) VALUES (?, ?)`, [imagePath, alt]);
        }
        const [resultLink] = await db.query(
            `INSERT INTO projects_contents (projects_id, contents_id) VALUES (?, ?)`,
            [proyecto, result.insertId]
        );
        return res.status(201).json({
            success: true,
            message: 'Contenido creado con éxito',
            data: { id: result.insertId, src: rutaFinal, alt }
        });
    }
    catch (error)
        {
        return res.status(500).json({
            success: false,
            message: 'Error interno del servidor; no se añade nada'});
        }
};

export async function putCnt(req, res) {
    try 
        {
            const { id } = req.params;
            const { proyecto, video, src, alt } = req.body;
            let result;
            let rutaFinal;    
            if (video === "true") {
                rutaFinal=src;   
                [result] = await db.query(
                    `UPDATE contents SET video = 1, src = ?, alt = NULL WHERE id = ?`,
                    [src, id]
                );
                rutaFinal=src;
            } else if (req.file) {
                const [rows] = await db.query(
                `SELECT categories.title FROM categories_projects
                    JOIN categories ON categories.id = categories_projects.categories_id
                    WHERE categories_projects.projects_id = ?`, [proyecto]
                );
                const folder = myFolder(rows[0].title);
                const imagePath = `/images/${folder}/${req.file.filename}`;
                rutaFinal=imagePath;
                [result] = await db.query(
                `UPDATE contents SET video = 0, src= ?, alt = ? WHERE id = ?`,
                [imagePath, alt, id]);
            } else {
                await db.query(
                    "UPDATE contents SET video = 0, alt = ? WHERE id = ?",
                    [alt, id]
                );
            }
            const [resultLink] = await db.query(
                `UPDATE projects_contents SET projects_id=? WHERE contents_id=?`,
                [proyecto, id]
            );
                return res.status(200).json({
                    success: true,
                    message: 'Contenido actualizado con éxito',
                    data: { id, video, src: rutaFinal, alt }
                });
        }
    catch (error) 
        {
            return res.status(500).json({
                success: false,
                message: 'Error interno del servidor; no se actualiza nada'});
        }
    
}

export async function delCnt(req, res) {
    try 
        {
            const { id } = req.params;
            const [resultLink] = await db.query(
                `DELETE FROM projects_contents WHERE contents_id=?`,
                [id]
            );
            const [result] = await db.query(
                `DELETE FROM contents WHERE id=?`, [id]
            );
            return res.status(200).json({
                success: true,
                message: 'Contenido eliminado con éxito',
                data: { id }
            });
        }   
    catch (error)
        {
            console.error(error);
            return res.status(500).json({
            success: false,
            message: 'Error interno del servidor'});
        }    

}