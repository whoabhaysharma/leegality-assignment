import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/helpers';
import { StarRating } from './common/StarRating';

export function ProductCard({ product }) {
  return (
    <Link
      to={`/product/${product.id}`}
      className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow text-gray-900 no-underline"
    >
      <div className="aspect-square flex items-center justify-center p-3 sm:p-4 md:p-6 bg-gray-50">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="max-w-full max-h-full object-contain"
          loading="lazy"
        />
      </div>
      <div className="p-2.5 sm:p-3 md:p-4">
        <h3 className="text-sm sm:text-base font-medium text-gray-800 mb-1.5 sm:mb-2 line-clamp-2">{product.title}</h3>
        <div className="flex items-center justify-between flex-wrap gap-1 sm:gap-2">
          <span className="text-base sm:text-lg font-bold text-blue-500">{formatPrice(product.price)}</span>
          <StarRating rating={product.rating} size={12} showValue />
        </div>
      </div>
    </Link>
  );
}
