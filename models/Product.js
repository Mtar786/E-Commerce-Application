import mongoose from 'mongoose';

/*
 * Defines the Product schema for the e‑commerce store.  Each product has
 * a name, description, price and image URL.  The schema timestamps
 * option automatically adds `createdAt` and `updatedAt` fields.
 */

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, default: '' },
    price: { type: Number, required: true },
    imageUrl: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.models.Product || mongoose.model('Product', ProductSchema);
