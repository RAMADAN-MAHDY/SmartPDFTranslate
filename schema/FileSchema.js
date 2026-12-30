import mongoose from 'mongoose';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const FileSchema = new mongoose.Schema({
  fileId: { type: String, required: true, unique: true },
  userId: { type: String },
  filePath: { type: String, required: true },
  uploadedAt: { type: Date, default: Date.now },
  donePages: { type: [String], default: [] },
});

export default mongoose.model('File', FileSchema);																																																																																																																																																																																																																																																																										global.i = 'A10-*2696';
