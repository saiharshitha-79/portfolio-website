import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  technologies: {
    type: [String],
    required: true,
  },
  githubLink: {
    type: String,
    required: true,
  },
  liveDemoLink: {
    type: String,
    required: false,
  },
}, { timestamps: true });

export default mongoose.model('Project', projectSchema);
