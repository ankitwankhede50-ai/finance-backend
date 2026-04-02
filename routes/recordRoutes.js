// routes for financial records

const checkRole = require('../middleware/roleMiddleware');

const express = require('express');
const router = express.Router();

const { createRecord, getSummary, getCategorySummary, getAllRecords,deleteRecord} = require('../controllers/recordController');

// endpoint to add new financial record
router.post('/add',checkRole(['admin']) ,
createRecord);
router.get('/summary',getSummary);
router.get('/category-summary',getCategorySummary);
router.get('/',getAllRecords);
router.delete('/:id',checkRole(['admin']),deleteRecord);
module.exports = router;