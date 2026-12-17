import express from "express";
import path from "path";
import retrieveCat from '../routeFiles/categories.js';
import postCat from '../routeFiles/categories.js';
import retrievePf from '../routeFiles/portfolio.js';
import { fileURLToPath } from "url";

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

router.get(['/admin', 'admin/{*splat}'], async (req, res) => {
  res.sendFile(path.join(__dirname, '../dist', '/admin.html'));
});

router.get('/data/', retrievePf);
router.get('/category', retrieveCat);
  
/*router.get("/", async (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', '/index.html'));
});*/

router.post("/category", postCat);

//router.post("/project", postPro); //ESTO ES LO MISMO DE CAT PERO PARA PRUYECTOS

//router.post("/content", postCon); //ESTO ES LO MISMO DE CAT PERO PARA COMENTARIOS

router.get("/{*splat}", async (req, res) => {
  res.sendFile(path.join(__dirname, '../dist', '/admin.html'));
});

export default router;