import { useParams, useNavigate } from 'react-router-dom';
import { useProduct } from '../hooks/useProducts';
import { formatPrice } from '../utils/helpers';
import { Header } from '../components/Header';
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
      <div className="min-h-screen bg-gray-100">
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-8 flex justify-center items-center min-h-[60vh]">
          <Spinner size="large" />
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <ErrorMessage
            message={error || 'Product not found'}
            onRetry={error ? () => navigate(0) : undefined}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 border border-gray-300 rounded-lg text-sm text-gray-700 bg-white hover:bg-gray-50 mb-4 sm:mb-6 transition-colors"
        >
          <ArrowLeft size={16} />
          Back
        </button>

        <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <div className="flex justify-center items-start">
              <img
                src={product.images?.[0] || product.thumbnail}
                alt={product.title}
                className="max-w-full max-h-[300px] sm:max-h-[400px] md:max-h-[500px] object-contain"
              />
            </div>

            <div className="flex flex-col gap-3 sm:gap-4">
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">{product.title}</h1>

              <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
                <span className="text-xl sm:text-2xl font-bold text-blue-500">{formatPrice(product.price)}</span>
                <StarRating rating={product.rating} size={16} showValue />
              </div>

              <div className="flex flex-col gap-1.5 sm:gap-2 text-sm sm:text-base">
                <p>
                  <span className="font-semibold text-gray-800">Brand:</span>{' '}
                  <span className="text-gray-600">{product.brand || 'N/A'}</span>
                </p>
                <p>
                  <span className="font-semibold text-gray-800">Category:</span>{' '}
                  <span className="text-gray-600">{product.category}</span>
                </p>
              </div>

              <div className="pt-3 sm:pt-4 border-t border-gray-200">
                <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 sm:mb-3">Description</h2>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{product.description}</p>
              </div>

              <div className="pt-3 sm:pt-4 border-t border-gray-200">
                <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3 sm:mb-4">Reviews</h2>
                <div className="flex flex-col gap-3 sm:gap-4">
                  {REVIEWS.map((review, index) => (
                    <div key={index} className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                        <span className="font-semibold text-gray-800">{review.name}</span>
                        <StarRating rating={review.rating} size={14} showValue />
                      </div>
                      <p className="text-sm sm:text-base text-gray-600">{review.comment}</p>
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
    </div>
  );
}
