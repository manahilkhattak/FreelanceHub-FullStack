const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../client')));

let services = [
    {id:1, title:"Logo Design", category:"design", price:5000, rating:4.5, description:"Logo design for your brand"},
    {id:2, title:"React Website", category:"development", price:20000, rating:4.8, description:"Full React website development"},
    {id:3, title:"Automation", category:"automation", price:100000, rating:4.9, description:"Automate your work with AI"},
    {id:4, title:"Video Editing", category:"video", price:100000, rating:4.6, description:"Professional video editing service"},
    {id:5, title:"Content Writing", category:"writing", price:3000, rating:4.3, description:"High quality content writing"},
];

let saved = [];
let hired = [];

app.get('/api/services', (req, res) => {
    res.json(services);
});

app.get('/api/services/:id', (req, res) => {
    const service = services.find(s => s.id === parseInt(req.params.id));
    if(!service) return res.status(404).json({message:"Service not found"});
    res.json(service);
});

app.post('/api/save', (req, res) => {
    const {service_id} = req.body;
    if(!service_id) return res.status(400).json({message:"Service id required"});
    const service = services.find(s => s.id === service_id);
    if(!service) return res.status(404).json({message:"Service not found"});
    const already_saved = saved.find(s => s.id === service_id);
    if(already_saved) return res.status(400).json({message:"Already saved"});
    saved.push(service);
    res.json({message:"Service saved!", service});
});

app.post('/api/hire', (req, res) => {
    const {service_id} = req.body;
    if(!service_id) return res.status(400).json({message:"Service id required"});
    const service = services.find(s => s.id === service_id);
    if(!service) return res.status(404).json({message:"Service not found"});
    const already_hired = hired.find(s => s.id === service_id);
    if(already_hired) return res.status(400).json({message:"Already hired"});
    hired.push(service);
    res.json({message:"Service hired!", service});
});

app.get('/api/saved', (req, res) => {
    res.json(saved);
});

app.get('/api/hired', (req, res) => {
    res.json(hired);
});

app.use((err, req, res, next) => {
    res.status(500).json({message:"Server error"});
});
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/index.html'));
});

app.listen(5000, () => console.log('Server running on port 5000'));