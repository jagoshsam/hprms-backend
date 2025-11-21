const mongoose = require('mongoose');

const PatientSchema = new mongoose.Schema({
    name: { type: String, required: true },       // FIXED
    age: { type: Number, required: true },        // FIXED
    disease: { type: String, required: true },    // FIXED
    status: { type: String, required: true },     // FIXED
}, { timestamps: true });

module.exports = mongoose.model('Patient', PatientSchema);
