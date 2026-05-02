const Allergy = require('../models/Allergy');
const Patient = require('../models/Patient');

const addAllergy = async (req, res) => {
  try {
    const userId = req.user._id;
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Allergy name is required' });
    }

    const patient = await Patient.findOne({ user: userId });
    if (!patient) {
      return res.status(404).json({ message: 'Patient profile not found' });
    }

    const allergy = await Allergy.create({
      patient: patient._id,
      name
    });

    res.status(201).json({ message: 'Allergy added', allergy });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const getAllergies = async (req, res) => {
    try {
      const userId = req.user._id;
  
      const patient = await Patient.findOne({ user: userId });
      if (!patient) {
        return res.status(404).json({ message: 'Patient profile not found' });
      }
  
      const allergies = await Allergy.find({ patient: patient._id });
  
      res.status(200).json({ allergies });
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  };

  const deleteAllergy = async (req, res) => {
    try {
      const userId = req.user._id;
      const allergyId = req.params.id;
  
      const patient = await Patient.findOne({ user: userId });
      if (!patient) {
        return res.status(404).json({ message: 'Patient profile not found' });
      }
  
      const allergy = await Allergy.findOne({ _id: allergyId, patient: patient._id });
      if (!allergy) {
        return res.status(404).json({ message: 'Allergy not found' });
      }
  
      await allergy.deleteOne();
  
      res.status(200).json({ message: 'Allergy deleted' });
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  };

  const addAllergyForPatient = async (req, res) => {
    try {
      const patientId = req.params.id;
      const { name } = req.body;
  
      if (!name) return res.status(400).json({ message: 'Allergy name is required' });
  
      const patient = await Patient.findById(patientId);
      if (!patient) return res.status(404).json({ message: 'Patient not found' });
  
      const allergy = await Allergy.create({ patient: patient._id, name });
  
      res.status(201).json({ message: 'Allergy added by doctor', allergy });
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  };


  const getAllergiesForPatient = async (req, res) => {
    try {
      const patientId = req.params.id;
      const allergies = await Allergy.find({ patient: patientId });
      res.status(200).json({ allergies });
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  };


  const deleteAllergyForPatient = async (req, res) => {
    try {
      const { id, allergyId } = req.params;
  
      const patient = await Patient.findById(id);
      if (!patient) return res.status(404).json({ message: 'Patient not found' });
  
      const allergy = await Allergy.findOne({ _id: allergyId, patient: patient._id });
      if (!allergy) return res.status(404).json({ message: 'Allergy not found' });
  
      await allergy.deleteOne();
      res.status(200).json({ message: 'Allergy deleted by doctor' });
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  };
  

  
  

module.exports = { addAllergy, getAllergies, deleteAllergy,addAllergyForPatient,getAllergiesForPatient,deleteAllergyForPatient };
