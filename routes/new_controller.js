const express = require('express');
const router = express.Router();
const DataController = require('../controllers/DataController')
const { find } = require("geo-tz")

router.get('/', DataController.getData);


// obliczanie stref czasowych dla dasboard_sun.js
router.post("/timezone", (req, res) => {
    const { latitude, longitude } = req.body;
    const zone = find(latitude, longitude)[0];
    res.json({ zone });
});

module.exports = router;