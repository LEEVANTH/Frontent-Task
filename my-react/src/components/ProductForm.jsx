import { useState } from 'react';
import api from '../api/axios';
import { toast } from 'react-toastify';

const ProductForm = ({ onProductAdded }) => {
    const [formData, setFormData] = useState({
        productName: '',
        price: '',
        rating: '',
        discount: '',
        availability: 'yes',
        category: '',
        company: ''
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const payload = {
                ...formData,
                price: Number(formData.price),
                rating: Number(formData.rating),
                discount: Number(formData.discount)
            };
            await api.post('/api/products', payload);
            toast.success('Product added successfully');
            setFormData({
                productName: '',
                price: '',
                rating: '',
                discount: '',
                availability: 'yes',
                category: '',
                company: ''
            });
            if (onProductAdded) onProductAdded();
        } catch (error) {
            console.error("Add product failed", error);
            const token = localStorage.getItem('token');
            const tokenStatus = token ? `Token present (${token.substring(0, 5)}...)` : 'NO TOKEN FOUND';
            const errorMessage = error.response?.data?.message || error.message || 'Failed to add product';
            toast.error(`Error: ${errorMessage}. Debug: ${tokenStatus}`, { autoClose: 10000 });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Add New Product</h3>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                    <label className="block text-gray-700 text-sm font-bold mb-2">Product Name</label>
                    <input type="text" name="productName" value={formData.productName} onChange={handleChange} className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 bg-white" required />
                </div>
                <div>
                    <label className="block text-gray-700 text-sm font-bold mb-2">Price</label>
                    <input type="number" name="price" value={formData.price} onChange={handleChange} className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 bg-white" required />
                </div>
                <div>
                    <label className="block text-gray-700 text-sm font-bold mb-2">Rating</label>
                    <input type="number" step="0.1" max="5" name="rating" value={formData.rating} onChange={handleChange} className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 bg-white" required />
                </div>
                <div>
                    <label className="block text-gray-700 text-sm font-bold mb-2">Discount (%)</label>
                    <input type="number" name="discount" value={formData.discount} onChange={handleChange} className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500" required />
                </div>
                <div>
                    <label className="block text-gray-700 text-sm font-bold mb-2">Company</label>
                    <input type="text" name="company" value={formData.company} onChange={handleChange} className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500" required />
                </div>
                <div>
                    <label className="block text-gray-700 text-sm font-bold mb-2">Category</label>
                    <input type="text" name="category" value={formData.category} onChange={handleChange} className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500" required />
                </div>
                <div>
                    <label className="block text-gray-700 text-sm font-bold mb-2">Availability</label>
                    <select name="availability" value={formData.availability} onChange={handleChange} className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <option value="yes">In Stock</option>
                        <option value="no">Out of Stock</option>
                    </select>
                </div>
                <div className="md:col-span-2 lg:col-span-3">
                    <button type="submit" disabled={loading} className="w-full bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700 transition duration-200 disabled:opacity-50">
                        {loading ? 'Adding...' : 'Add Product'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ProductForm;
