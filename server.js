const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();
app.use(cors());
app.use(express.json());

// Static frontend
app.use(express.static(__dirname));

// API endpoint example
app.get('/api/status', (req,res)=>{
    res.json({status:'Backend running successfully 🚀'});
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=>console.log(`🚀 VEIGO Server running on port ${PORT}`));