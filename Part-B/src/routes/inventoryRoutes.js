const express = require('express');
const router = express.Router();
const { createInventory, getInventory, getInventoryGroupedBySupplier } = require('../controllers/inventoryController');

router.post('/', createInventory);
router.get('/', getInventory);
router.get('/grouped', getInventoryGroupedBySupplier);

module.exports = router;