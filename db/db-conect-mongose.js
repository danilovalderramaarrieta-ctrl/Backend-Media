const mongoose = require('mongoose');

// La cadena de conexión se lee de la variable de entorno MONGO_URI (archivo .env).
// Nunca escriba usuarios ni contraseñas directamente en el código.
const getConection = async () => {
    const url = process.env.MONGO_URI;

    if (!url) {
        console.error('Falta la variable de entorno MONGO_URI. Revise el archivo .env (vea .env.example).');
        process.exit(1);
    }

    try {
        await mongoose.connect(url);
        console.log('Conexión exitosa a MongoDB');
    } catch (error) {
        console.error('No fue posible conectar con MongoDB:', error.message);
        process.exit(1);
    }
};

module.exports = {
    getConection
};
