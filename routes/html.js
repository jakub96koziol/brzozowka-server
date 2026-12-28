const path = require('path');
const express = require('express');
const router = express.Router();

const ModuleData = require("../model/Ecowitt")
const RainTankData = require('../model/RainWater')

router.get('/', (req, res) => { res.sendFile(path.join(__dirname, '../public/html', 'index.html')); })
router.get('/dashboard_outside', (req, res) => { res.sendFile(path.join(__dirname, '../public/html', 'dashboard_outside.html')); })
router.get('/charts_outside', (req, res) => { res.sendFile(path.join(__dirname, '../public/html', 'charts_outside.html')); })
router.get('/dashboard_inside', (req, res) => { res.sendFile(path.join(__dirname, '../public/html', 'dashboard_inside.html')); })
router.get('/charts_inside', (req, res) => { res.sendFile(path.join(__dirname, '../public/html', 'charts_inside.html')); });
router.get('/dashboard_sun', (req, res) => { res.sendFile(path.join(__dirname, '../public/html', 'dashboard_sun.html')); })
router.get('/map', (req, res) => { res.sendFile(path.join(__dirname, '../public/html', 'map.html')); })


router.get('/delete', async (req, res) => { // usuwanie wszytskiego z danej kolekcji 
  try {
    await RainTankData.deleteMany({});

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router