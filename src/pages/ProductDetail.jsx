import { useParams, useNavigate } from 'react-router-dom';
import { useProduct } from '../hooks/useProducts';
import { formatPrice } from '../utils/helpers';
import { Spinner } from '../components/common/Spinner';
import { ErrorMessage } from '../components/common/ErrorMessage';
import { StarRating } from '../components/common/StarRating';
import { Pagination } from '../components/Pagination';
import { ArrowLeft } from 'lucide-react';

const REVIEWS = [
  {
    name: 'Emily',
    rating: 4.0,
    comment: 'Excellent phone with great camera and battery life. Highly recommended!',
  },
  {
    name: 'John',
    rating: 4.0,
    comment: "Very satisfied with the performance and features. It's a great value for the money.",
  },
];

const TOTAL_PRODUCTS = 30;

export function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { product, loading, error } = useProduct(id);

  const currentId = Number(id);
  const currentPage = currentId;
  const totalPages = TOTAL_PRODUCTS;

  const handlePageChange = (page) => {
    navigate(`/product/${page}`);
    window.scrollTo(0, 0);
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 flex justify-center items-center min-h-[60vh]">
        <Spinner size="large" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <ErrorMessage
          message={error || 'Product not found'}
          onRetry={error ? () => navigate(0) : undefined}
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 bg-white hover:bg-gray-50 mb-6 transition-colors"
      >
        <ArrowLeft size={16} />
        Back
      </button>

      <div className="bg-white rounded-xl shadow-sm p-6 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex justify-center items-start">
            <img
              src={product.images?.[0] || product.thumbnail}
              alt={product.title}
              className="max-w-full max-h-[500px] object-contain"
            />
          </div>

          <div className="flex flex-col gap-4">
            <h1 className="text-3xl font-bold text-gray-900">{product.title}</h1>

            <div className="flex items-center gap-4">
              <span className="text-2xl font-bold text-blue-500">{formatPrice(product.price)}</span>
              <StarRating rating={product.rating} size={18} showValue />
            </div>

            <div className="flex flex-col gap-2 text-base">
              <p>
                <span className="font-semibold text-gray-800">Brand:</span>{' '}
                <span className="text-gray-600">{product.brand || 'N/A'}</span>
              </p>
              <p>
                <span className="font-semibold text-gray-800">Category:</span>{' '}
                <span className="text-gray-600">{product.category}</span>
              </p>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Description</h2>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Reviews</h2>
              <div className="flex flex-col gap-4">
                {REVIEWS.map((review, index) => (
                  <div key={index} className="flex flex-col gap-1">
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-gray-800">{review.name}</span>
                      <StarRating rating={review.rating} size={14} showValue />
                    </div>
                    <p className="text-gray-600">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
}
