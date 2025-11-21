const Patient = require('../models/Patient');

exports.createPatient = async (req, res) => {
    const data = req.body;
    const patient = new Patient(data);
    await patient.save();
    res.status(201).json({ success: true, data: patient });
};

exports.listPatients = async (req, res) => {
    const patients = await Patient.find().sort({ createdAt: -1 });
    res.json({ success: true, data: patients });
};

exports.getPatient = async (req, res) => {
    const patient = await Patient.findById(req.params.id);
    if (!patient) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, data: patient });
};

exports.updatePatient = async (req, res) => {
    const patient = await Patient.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!patient) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, data: patient });
};

exports.deletePatient = async (req, res) => {
    const patient = await Patient.findByIdAndDelete(req.params.id);
    if (!patient) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, message: 'Deleted' });
};
