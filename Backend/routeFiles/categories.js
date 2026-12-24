import db from "../config/db.js";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import myFolder from "./dossier.js";

let categories = [];
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export default async function retrieveCat(req, res) {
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

export async function postCat(req, res) {
    try
        {   
            const {title, alt, slug} = req.body;
            const folder = myFolder(title);
            fs.mkdirSync(path.join(__dirname, "..", "public", "images", folder), { recursive: true });
            if (!req.file) {
                return res.status(400).json({ success: false, message: 'Falta la imagen' });
            }

            const imagePath = `/images/Poster/${req.file.filename}`;

            const [result] = await db.query(
                `INSERT INTO categories (title, image, alt, slug) VALUES (?, ?, ?, ?)`,
                [title, imagePath, alt, slug]
            );

            return res.status(201).json({
                success: true,
                message: 'Categoría creada con éxito',
                data: { id: result.insertId, title }
            });            
        }
    catch (error) 
        {
            return res.status(500).json({
                success: false,
                message: 'Error interno del servidor'});
        }
};

export async function putCat(req, res) {
    try
        {
            const { id } = req.params;
            const {title, alt, slug} = req.body;

            const imagePath = req.file ? `/images/Poster/${req.file.filename}` : null;

            let result;
            if (imagePath) {
                [result] = await db.query(
                    `UPDATE categories SET title=?, slug=?, image=?, alt=? WHERE id=?`,
                    [title, slug, imagePath, alt, id]
                );
            } else {
                [result] = await db.query(
                    `UPDATE categories SET title=?, slug=?, alt=? WHERE id=?`,
                    [title, slug, alt, id]
                );
            }

            return res.status(200).json({
                success: true,
                message: 'Categoría actualizada con éxito',
                data: { id, title }
            });
        }
    catch (error) 
        {
            console.error(error);
            return res.status(500).json({
                success: false,
                message: 'Error interno del servidor'});
        }
};

export async function delCat(req, res) {
    try
        {
            const {id} = req.params;
            const [result] = await db.query(
                `DELETE FROM categories WHERE id=?`, [id]
            );
            return res.status(200).json({
                success: true,
                message: 'Categoría eliminada con éxito',
                data: { id }
            });
        }
    catch(error) 
        {
            console.error(error);
            return res.status(500).json({
            success: false,
            message: 'Error interno del servidor'});
        }
}