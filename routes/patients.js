const express = require('express');
const router = express.Router();

const { requireAuth } = require('../middleware/authMiddleware');
const patientController = require('../controllers/patientController.js');
console.log("DEBUG requireAuth =", requireAuth);

router.use(requireAuth);

router.post('/', patientController.createPatient);
router.get('/', patientController.listPatients);
router.get('/:id', patientController.getPatient);
router.put('/:id', patientController.updatePatient);
router.delete('/:id', patientController.deletePatient);

module.exports = router;
