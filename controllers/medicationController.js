const Medication = require('../models/Medication');
const Patient = require('../models/Patient');

const addMedication = async (req, res) => {
  try {
    const userId = req.user._id;
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Medication name is required' });
    }

    const patient = await Patient.findOne({ user: userId });
    if (!patient) {
      return res.status(404).json({ message: 'Patient profile not found' });
    }

    const medication = await Medication.create({
      patient: patient._id,
      name
    });

    res.status(201).json({ message: 'Medication added', medication });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const getMedication = async (req, res) => {
    try {
      const userId = req.user._id;
  
      const patient = await Patient.findOne({ user: userId });

      if (!patient) {
        return res.status(404).json({ message: 'Patient profile not found' });
      }
  
      const medication = await Medication.find({ patient: patient._id });
  
      res.status(200).json({ medication }); // returns [] if none, and that's perfect
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  };

  const deleteMedication = async (req, res) => {
    try {
      const userId = req.user._id;
      const medicationId = req.params.id;
  
      const patient = await Patient.findOne({ user: userId });
      if (!patient) {
        return res.status(404).json({ message: 'Patient profile not found' });
      }
  
      const medication = await Medication.findOne({ _id: medicationId, patient: patient._id });
      if (!medication) {
        return res.status(404).json({ message: 'Medication not found' });
      }
  
      await medication.deleteOne();
  
      res.status(200).json({ message: 'Medication deleted' });
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  };
  
  const addMedicationForPatient = async (req, res) => {
    try {
      const patientId = req.params.id;
      const { name } = req.body;
  
      if (!name) return res.status(400).json({ message: 'Medication name is required' });
  
      const patient = await Patient.findById(patientId);
      if (!patient) return res.status(404).json({ message: 'Patient not found' });
  
      const medication = await Medication.create({ patient: patient._id, name });
  
      res.status(201).json({ message: 'Medication added by doctor/admin', medication });
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  };

  const getMedicationsForPatient = async (req, res) => {
    try {
      const patientId = req.params.id;
      const medications = await Medication.find({ patient: patientId });
      res.status(200).json({ medications });
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  };


  const deleteMedicationForPatient = async (req, res) => {
    try {
      const { id, medicationId } = req.params;
  
      const patient = await Patient.findById(id);
      if (!patient) return res.status(404).json({ message: 'Patient not found' });
  
      const medication = await Medication.findOne({ _id: medicationId, patient: patient._id });
      if (!medication) return res.status(404).json({ message: 'Medication not found' });
  
      await medication.deleteOne();
      res.status(200).json({ message: 'Medication deleted by doctor/admin' });
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  };

  

module.exports = { addMedication, getMedication, deleteMedication,addMedicationForPatient,getMedicationsForPatient,deleteMedicationForPatient };
