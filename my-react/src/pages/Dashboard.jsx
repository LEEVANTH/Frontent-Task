import { useState, useEffect, useCallback } from 'react';
import Navbar from '../components/Navbar';
import ProductForm from '../components/ProductForm';
import ProductList from '../components/ProductList';
import api from '../api/axios';
import { toast } from 'react-toastify';

const Dashboard = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchProducts = useCallback(async () => {
        setLoading(true);
        try {
            const response = await api.get('/api/products');
            console.log("Fetch products response:", response.data);
            if (Array.isArray(response.data)) {
                setProducts(response.data);
            } else if (response.data && Array.isArray(response.data.products)) {
                setProducts(response.data.products);
            } else if (response.data && Array.isArray(response.data.data)) {
                setProducts(response.data.data);
            } else {
                console.error("Unexpected response format:", response.data);
                setProducts([]);
                toast.error('Invalid data format received from server');
            }
        } catch (error) {
            console.error("Fetch products failed", error);
            toast.error('Failed to load products');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    return (
        <div className="min-h-screen bg-gray-100 font-sans">
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 py-8">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                    <p className="text-gray-600 mt-2">Manage your inventory and products.</p>
                </header>

                <ProductForm onProductAdded={fetchProducts} />

                {/* Debug Section */}
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-8">
                    <div className="flex">
                        <div className="ml-3">
                            <h3 className="text-sm font-medium text-yellow-800">Debug Information</h3>
                            <div className="mt-2 text-sm text-yellow-700">
                                <p><strong>Token in Storage:</strong> {localStorage.getItem('token') ? 'Yes' : 'No'}</p>
                                <p><strong>Token Preview:</strong> {localStorage.getItem('token')?.substring(0, 10)}...</p>
                                <p><strong>Products Loaded:</strong> {products.length}</p>
                                <button
                                    onClick={() => alert(`Token: ${localStorage.getItem('token')}`)}
                                    className="mt-2 bg-yellow-200 px-3 py-1 rounded text-xs font-bold hover:bg-yellow-300"
                                >
                                    Show Full Token
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Product List</h2>
                    {loading ? (
                        <div className="flex justify-center items-center py-20">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                        </div>
                    ) : (
                        <ProductList products={products} onProductDeleted={fetchProducts} />
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
