import mongoose from "mongoose";

const conectarDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("✅ MongoDB conectado correctamente"); 
    } catch (error) {
        console.error("❌ Error al conectar a MongoDB:", error.message); 
        // Si hay un error crítico en la conexión, cerramos el proceso 
        process.exit(1); 
    }
};

export default conectarDB;