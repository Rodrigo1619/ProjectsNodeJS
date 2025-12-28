import 'dotenv/config' /* EL ORDEN IMPORTA, SI LO PONGO ABAJO ME DA ERROR EN LA BASE DE DATOS */
import app from "./app.js";
import { sequelize } from "./database/database.js";
const port = process.env.PORT;

async function main() {

    try{
        await sequelize.sync({ force: false }); /* force:true lo que hace es que fuerza la tabla para que este como en el modelo si se hicieron cambios */
        console.log("conexion establecida con exito");
        app.listen(port, () => {
            console.log("server escuchando en puerto", port);
        });
    }catch(error){
        console.error("no se pudo conectar a la base de datos:", error);
    }

}

main();