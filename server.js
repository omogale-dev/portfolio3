const express = require('express');
const app = express();

app.use(express.static('public'));

app.get('/api', (req,res)=>{
res.send("Portfolio API Running");
});

app.listen(3000,()=>{
console.log("Server Running on Port 3000");
});