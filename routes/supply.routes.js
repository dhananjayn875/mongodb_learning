const express = require('express');
const Supply = require('../models/Supply');
const router = express.Router();

router.get('/read', async (req, res) => {
  try {
    const data = await Supply.find();

    return res.status(200).json({
      message: "Data retrieved successfully",
      info: data
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.post('/insert', async (req, res) => {
  try {
    const{itemName,quantity,category,isHazardous} = req.body;
    const newData = new Supply(req.body);
    const savedData = await newData.save();
    
    return res.status(201).json({
      message: "created successfully",
      info:savedData
    });
  }catch (e) {
    res.status(500).json({error:e.message });
  }
});

module.exports = router;