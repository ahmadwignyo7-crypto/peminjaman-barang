// import library
const express = require('express');
const dotenv = require ('dotenv');
const cors = require ('cors');

// file konfiguarasi env
dotenv.config();

// express
const app = express();
const PORT = process.env.PORT || 9000;

// midlleware dasar
app.use(cors());
app.use(express.urlencoded({extended:true}));

// endpoint
app.get('/',(req,res) => {
     res.status(200).json({
        success: true,
        message: 'endpoint telah ditemukan',
        version:'1.0.0'
     });
});

app.get('/api/status' ,(req,res) =>{
    res.status(200).json ({
        success:true,
        message: 'server berjalan dengan baik',
        timestamp: new Date().toISOString()
    });
});

app.use((req,res) =>{
    res.status(404).json ({
        success: true,
        message: 'endpoint tidak ditemukan'
    });
});

// jalanakan server
app.listen(PORT, () => {
    console.log(`============================`);
    console.log(`server jalan di: $http://localhost:${PORT}`);
    console.log(`ENVIROMENT: ${process.env.NODE_ENV ||  'development'}`);
    console.log(`============================`);
});

