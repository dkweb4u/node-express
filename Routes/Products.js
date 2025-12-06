const express = require('express');
const router = express.Router();

router.get('/',(req,res)=>{
    res.json([
        {
            "id":1,
            "name": "laptop",
            "price": 12300
        },
        {
            "id":2,
            "name": "mobile",
            "price": 5300
        }
    ])
})

router.get('/:id',(req,res)=>{
    let id = Number(req.params.id);
    const products = [
        {
            "id":1,
            "name": "laptop",
            "price": 12300
        },
        {
            "id":2,
            "name": "mobile",
            "price": 5300
        }
    ];

    let cproduct = products.find(product => product.id  === id);
    
    res.json(cproduct);
})

module.exports = router