const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res)=>{
    res.json({message: 'Hello from CI/CD Pipeline!', staus: 'success'});
});

app.get('/helth', (req, res)=>{
    res.json({status: 'healthy', timestamp: new DataTransfer().toISOString() });
});

const server = app.listen(PORT, ()=>{
    console.log('Server running on port ${PORT}');
});

