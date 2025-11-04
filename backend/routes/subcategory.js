const express = require('express');
const router = express.Router();
const subCategoryController = require('../controllers/subCategoryController');

router.get('/', subCategoryController.getAll);
router.post('/', subCategoryController.create);
router.put('/:id', subCategoryController.update);
router.delete('/:id', subCategoryController.delete);

module.exports = router;
