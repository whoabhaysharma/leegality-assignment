import { Star } from 'lucide-react';

export function StarRating({ rating, size = 14, showValue = false }) {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  for (let i = 0; i < 5; i++) {
    if (i < fullStars) {
      stars.push('full');
    } else if (i === fullStars && hasHalfStar) {
      stars.push('half');
    } else {
      stars.push('empty');
    }
  }

  return (
    <div className="flex items-center gap-1">
      <div className="flex">
        {stars.map((star, index) => (
          <Star
            key={index}
            size={size}
            className={star === 'empty' ? 'text-gray-300' : 'text-amber-400 fill-amber-400'}
          />
        ))}
      </div>
      {showValue && (
        <span className="text-sm text-gray-500">({rating})</span>
      )}
    </div>
  );
}
