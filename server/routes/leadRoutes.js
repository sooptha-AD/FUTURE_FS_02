const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  getLeads,
  getLeadById,
  createLead,
  updateLead,
  deleteLead,
  addNote,
  getStats
} = require('../controllers/leadController');

// All routes protected
router.use(protect);

// Stats route
router.get('/stats', getStats);

// CRUD routes
router.route('/')
  .get(getLeads)
  .post(createLead);

router.route('/:id')
  .get(getLeadById)
  .put(updateLead)
  .delete(deleteLead);

// Notes route
router.post('/:id/notes', addNote);

module.exports = router;
