const BloodTest = require('../models/BloodTests');
const Patient = require('../models/Patient');
const { execFile } = require('child_process');
const path = require('path');


const addBloodTest = async (req, res) => {
  try {
    const userId = req.user._id;
    const file = req.file;

    if (!file) {
      return res.status(400).json({ message: 'No image file uploaded.' });
    }

    const patient = await Patient.findOne({ user: userId });
    if (!patient) {
      return res.status(404).json({ message: 'Patient profile not found.' });
    }

    const imagePath = path.join(__dirname, '..', file.path);
    const pythonScript = path.join(__dirname, '..', 'ai', 'extract_blood_data.py');

    console.log('Running OCR for:', imagePath);

    execFile('python', [pythonScript, imagePath], (error, stdout, stderr) => {
      if (error) {
        console.error('Python error:', error);
        return res.status(500).json({ message: 'Error extracting data.', error: error.message });
      }

      let extractedData;
      try {
        extractedData = JSON.parse(stdout);
        console.log('OCR output:', extractedData);
      } catch (parseErr) {
        console.error('JSON parse error:', parseErr);
        return res.status(500).json({ message: 'Invalid JSON from AI parser.' });
      }

      BloodTest.create({
        patient: patient._id,
        data: extractedData
      }).then(bloodTest => {
        res.status(201).json({ message: 'Blood test added', bloodTest });
      }).catch(err => {
        console.error('DB error:', err);
        res.status(500).json({ message: 'Database error.', error: err.message });
      });
    });

  } catch (err) {
    console.error('Server error:', err);
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};


const getBloodTests = async (req, res) => {
  try {
    const userId = req.user._id;
    const patient = await Patient.findOne({ user: userId });
    if (!patient) return res.status(404).json({ message: 'Patient profile not found' });

    const bloodTests = await BloodTest.find({ patient: patient._id });
    res.status(200).json({ bloodTests });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const deleteBloodTest = async (req, res) => {
  try {
    const userId = req.user._id;
    const bloodTestId = req.params.id;

    const patient = await Patient.findOne({ user: userId });
    if (!patient) return res.status(404).json({ message: 'Patient profile not found' });

    const bloodTest = await BloodTest.findOne({ _id: bloodTestId, patient: patient._id });
    if (!bloodTest) return res.status(404).json({ message: 'Blood test not found' });

    await bloodTest.deleteOne();
    res.status(200).json({ message: 'Blood test deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};


const addBloodTestForPatient = async (req, res) => {
  try {
    const patientId = req.params.id;
    const file = req.file;

    if (!file) {
      return res.status(400).json({ message: 'No file uploaded.' });
    }

    const patient = await Patient.findById(patientId);
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found.' });
    }

    const imagePath = path.join(__dirname, '..', file.path);
    const pythonScript = path.join(__dirname, '..', 'ai', 'extract_blood_data.py');

    console.log('Running OCR for patient:', imagePath);

    execFile('python', [pythonScript, imagePath], (error, stdout, stderr) => {
      if (error) {
        console.error('Python error:', error);
        return res.status(500).json({ message: 'Error processing blood test', error: error.message });
      }

      let bloodTestData;
      try {
        bloodTestData = JSON.parse(stdout);
        console.log('OCR output:', bloodTestData);
      } catch (parseErr) {
        console.error('JSON parse error:', parseErr);
        return res.status(500).json({ message: 'Failed to parse blood test data' });
      }

      BloodTest.create({
        patient: patient._id,
        data: bloodTestData
      }).then(savedTest => {
        res.status(201).json({
          message: 'Blood test uploaded and saved successfully',
          bloodTest: savedTest
        });
      }).catch(dbErr => {
        console.error('DB error:', dbErr);
        res.status(500).json({ message: 'Failed to save blood test', error: dbErr.message });
      });
    });

  } catch (err) {
    console.error('Controller error:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};



const getBloodTestsForPatient = async (req, res) => {
  try {
    const patientId = req.params.id;

    const patient = await Patient.findById(patientId);
    if (!patient) return res.status(404).json({ message: 'Patient profile not found' });

    const bloodTests = await BloodTest.find({ patient: patient._id });
    res.status(200).json({ bloodTests });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const deleteBloodTestForPatient = async (req, res) => {
  try {
    const patientId = req.params.id;
    const bloodTestId = req.params.bloodTestId;

    const patient = await Patient.findById(patientId);
    if (!patient) return res.status(404).json({ message: 'Patient profile not found' });

    const bloodTest = await BloodTest.findOne({ _id: bloodTestId, patient: patient._id });
    if (!bloodTest) return res.status(404).json({ message: 'Blood test not found' });

    await bloodTest.deleteOne();
    res.status(200).json({ message: 'Blood test deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = {addBloodTest,getBloodTests,deleteBloodTest,addBloodTestForPatient,getBloodTestsForPatient, deleteBloodTestForPatient};

