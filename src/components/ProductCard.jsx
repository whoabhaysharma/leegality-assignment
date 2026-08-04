import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/helpers';
import { StarRating } from './common/StarRating';

export function ProductCard({ product }) {
  return (
    <Link
      to={`/product/${product.id}`}
      className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow text-gray-900 no-underline"
    >
      <div className="aspect-square flex items-center justify-center p-6 bg-gray-50">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="max-w-full max-h-full object-contain"
          loading="lazy"
        />
      </div>
      <div className="p-4">
        <h3 className="text-base font-medium text-gray-800 mb-2">{product.title}</h3>
        <div className="flex items-center justify-between flex-wrap gap-2">
          <span className="text-lg font-bold text-blue-500">{formatPrice(product.price)}</span>
          <StarRating rating={product.rating} showValue />
        </div>
      </div>
    </Link>
  );
}
