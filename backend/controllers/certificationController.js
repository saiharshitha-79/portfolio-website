import Certification from '../models/Certification.js';

export const getCertifications = async (req, res) => {
  try {
    const certs = await Certification.find().sort({ createdAt: -1 });
    res.json(certs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const addCertification = async (req, res) => {
  try {
    const cert = new Certification(req.body);
    const savedCert = await cert.save();
    res.status(201).json(savedCert);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const deleteCertification = async (req, res) => {
  try {
    await Certification.findByIdAndDelete(req.params.id);
    res.json({ message: 'Certification deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
