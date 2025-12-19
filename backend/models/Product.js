import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  weight: { type: String, required: true },
  image: { type: String, required: true },
  stock: { type: Number, default: 100 }
}, { timestamps: true });

export default mongoose.model('Product', productSchema);