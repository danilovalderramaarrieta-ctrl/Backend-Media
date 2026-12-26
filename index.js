require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { getConection } = require('./db/db-conect-mongose');


const app =express();
const port = process.env.PORT || 4000;

//implementamos cors
app.use(cors());

getConection();



//parser JSON

app.use(express.json());

app.use('/genero',require('./router/genero'));
app.use('/director',require('./router/director'));
app.use('/tipo',require('./router/tipo'));
app.use('/productora',require('./router/productora'));
app.use('/media',require('./router/media'));


app.listen(port,()=>{
    console.log(`API escuchando en el puerto ${port}`)
})
