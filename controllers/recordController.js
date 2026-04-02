// handling financial record creation

const Record = require('../models/Record');

const createRecord = async (req, res) => {
  try {
    const recordData = req.body;

    // basic validation
    if (!recordData.amount || !recordData.type || !recordData.category || !recordData.userId) {
      return res.status(400).json({
        message: 'Missing required record details'
      });
    }

    // creating new record
    const newRecord = await Record.create(recordData);

    return res.status(201).json({
      message: 'Record added successfully',
      data: newRecord
    });

  } catch (err) {
  console.error("RECORD ERROR:", err);

  return res.status(500).json({
    message: err.message
  });
}
};

// generating basic financial summary

const getSummary = async (req, res) => {
  try {
    const records = await Record.find();

    let totalIncome = 0;
    let totalExpense = 0;

    // calculating totals 
    records.forEach(record => {
      if (record.type === 'income' ) {
        totalIncome += record.amount;
      } else {
        totalExpense += record.amount;
      }
    });

    const netBalance = totalIncome - totalExpense;

    return res.status(200).json({
      totalIncome,
      totalExpense,
      netBalance
    });

  } catch (err) {
    console.error("SUMMARY ERROR:", err);

    return res.status(500).json({
      message: 'Unable to generate summary'
    });
  }
};

// category-wise expense summary

const getCategorySummary = async (req, res) => {
  try {
    const records = await Record.find({ type: 'expense' });

    let categoryMap = {};

    records.forEach(record => {
      if (!categoryMap[record.category]) {
        categoryMap[record.category] = 0;
      }

      categoryMap[record.category] += record.amount;
    });

    return res.status(200).json(categoryMap);

  } catch (err) {
    console.error("CATEGORY SUMMARY ERROR:", err);

    return res.status(500).json({
      message: 'Unable to generate category summary'
    });
  }
};

// fetch all records (with optional filtering)

const getAllRecords = async (req, res) => {
  try {
    const { type, category } = req.query;

    let filter = {};

    // optional filters
    if (type) filter.type = type;
    if (category) filter.category = category;

    const records = await Record.find(filter);

    return res.status(200).json({
      count: records.length,
      data: records
    });

  } catch (err) {
    console.error("GET RECORDS ERROR:", err);

    return res.status(500).json({
      message: 'Unable to fetch records'
    });
  }
};

// delete a record by id

const deleteRecord = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Record.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({
        message: 'Record not found'
      });
    }

    return res.status(200).json({
      message: 'Record deleted successfully'
    });

  } catch (err) {
    console.error("DELETE RECORD ERROR:", err);

    return res.status(500).json({
      message: 'Unable to delete record'
    });
  }
};

module.exports = {
  createRecord,getSummary,getCategorySummary,getAllRecords,deleteRecord
};