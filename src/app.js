import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import cors from "cors";
import conectarDB from "./config/db.js";
import productoRoutes from "./routes/productoRoutes.js";

dotenv.config();

const app = express();

conectarDB();

// Middlewares
app.use(cors());                // Permite peticiones desde otros dominios
app.use(morgan("dev"));         // Muestra las peticiones en la consola
app.use(express.json());        // Permite recibir JSON en el cuerpo de las peticiones 

app.use("/api/productos", productoRoutes); 
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});