import api from '../api/axios';
import { toast } from 'react-toastify';

// I'll stick to text or SVG for now to avoid extra dependency installation if I can
const TrashIconSvg = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
    </svg>
);


const ProductList = ({ products, onProductDeleted }) => {

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this product?")) return;

        try {
            await api.delete(`/api/products/${id}`);
            toast.success('Product deleted');
            if (onProductDeleted) onProductDeleted();
        } catch (error) {
            console.error("Delete failed", error);
            toast.error('Failed to delete product');
        }
    };

    if (!products || !Array.isArray(products) || products.length === 0) {
        return (
            <div className="text-center py-10 bg-white rounded-lg shadow">
                <p className="text-gray-500 text-lg">No products found. Add one above!</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
                <div key={product.id || product._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col">
                    <div className="p-5 flex-grow">
                        <div className="flex justify-between items-start mb-2">
                            <h4 className="text-lg font-bold text-gray-800 line-clamp-2">{product.productName}</h4>
                            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full uppercase font-semibold tracking-wide">
                                {product.category}
                            </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-1">{product.company}</p>
                        <div className="flex items-center space-x-2 my-2">
                            <span className="text-2xl font-bold text-gray-900">${product.price}</span>
                            {product.discount > 0 && (
                                <span className="text-sm text-red-500 line-through">
                                    ${(Number(product.price) + (Number(product.price) * Number(product.discount) / 100)).toFixed(2)}
                                </span>
                            )}
                        </div>
                        <div className="flex justify-between items-center text-sm text-gray-500 mt-2">
                            <span>Rating: <span className="text-yellow-500 font-bold">{product.rating} ★</span></span>
                            <span className={product.availability === 'yes' ? 'text-green-600' : 'text-red-600'}>
                                {product.availability === 'yes' ? 'In Stock' : 'Out of Stock'}
                            </span>
                        </div>
                    </div>
                    <div className="bg-gray-50 px-5 py-3 border-t flex justify-end">
                        <button
                            onClick={() => handleDelete(product.id || product._id)}
                            className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 transition"
                            title="Delete Product"
                        >
                            <TrashIconSvg />
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ProductList;
