import path from "path";
import fs from "fs";
import url from "url";
import cors from "cors";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import express from "express";
import multer from "multer";
import retrievePf from './routeFiles/portfolio.js';
import retrieveCat, {postCat, putCat, delCat} from './routeFiles/categories.js';
import retrievePrj, {postPrj, putPrj, delPrj} from './routeFiles/projects.js';
import retrieveCnt, {postCnt, putCnt, delCnt, uploadCnt} from './routeFiles/contents.js';

//import adminRoutes from "./routes/admin.routes.js";
dotenv.config();

const app = express();
const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use('/assets', express.static(path.join(__dirname, 'dist/assets'), {
    setHeaders: (res, filePath) => {
        if (filePath.endsWith('.js')) {
            res.setHeader('Content-Type', 'application/javascript');
        } else if (filePath.endsWith('.css')) {
            res.setHeader('Content-Type', 'text/css');
        }
    }
}));
app.use(express.static(path.join(__dirname, 'public')));

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

//app.use('/admin', adminRoutes);
// app.use(express.static(path.join(__dirname, "public")));

var access = fs.createWriteStream('./node.admin.log', { flags: 'a' });
//var error = fs.createWriteStream('./node.error.log', { flags: 'a' });
process.stdout.write = process.stderr.write = access.write.bind(access);
app.get('/admin', async (req, res) => {
  res.sendFile(path.join(__dirname, './dist', '/admin.html'));
});

const categoryDir = path.join(__dirname, "public", "images", "Poster");
fs.mkdirSync(categoryDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, categoryDir),
  filename: (req, file, cb) => cb(null, file.originalname),
});
const upload = multer({ storage });

app.get('/data/', retrievePf);
app.get('/category', retrieveCat);
app.post("/admin/category", upload.single("image"), postCat);
app.put("/admin/category/:id", upload.single("image"), putCat);
app.delete("/admin/category/:id", delCat);
app.get('/project', retrievePrj);
app.post("/admin/project", upload.none(), postPrj);
app.put("/admin/project/:id", upload.none(), putPrj);
app.delete("/admin/project/:id", delPrj);
app.get('/content', retrieveCnt);
app.post("/admin/content", uploadCnt.single("image"), postCnt);
app.put("/admin/content/:id", uploadCnt.single("image"), putCnt);
app.delete("/admin/content/:id", delCnt);

app.get("/admin/{*splat}", async (req, res) => {
  res.sendFile(path.join(__dirname, './dist', '/admin.html'));
});

app.listen(process.env.PORTADMIN || 3001, "0.0.0.0")