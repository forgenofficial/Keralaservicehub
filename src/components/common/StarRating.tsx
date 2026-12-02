import React from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  maxStars?: number;
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
  onRatingChange?: (rating: number) => void;
  showText?: boolean;
  reviewsCount?: number;
}

export const StarRating: React.FC<StarRatingProps> = ({
  rating,
  maxStars = 5,
  size = 'sm',
  interactive = false,
  onRatingChange,
  showText = true,
  reviewsCount
}) => {
  const sizeClasses = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-6 h-6'
  };

  const textClasses = {
    sm: 'text-xs',
    md: 'text-sm font-semibold',
    lg: 'text-base font-bold'
  };

  return (
    <div className="flex items-center gap-1.5 select-none">
      <div className="flex items-center">
        {Array.from({ length: maxStars }).map((_, index) => {
          const starValue = index + 1;
          const isFilled = starValue <= Math.round(rating);

          return (
            <button
              key={index}
              type="button"
              disabled={!interactive}
              onClick={() => interactive && onRatingChange && onRatingChange(starValue)}
              className={`${interactive ? 'cursor-pointer hover:scale-110 transition-transform' : 'cursor-default'}`}
            >
              <Star
                className={`${sizeClasses[size]} ${
                  isFilled
                    ? 'text-lime-500 fill-lime-400'
                    : 'text-zinc-300'
                }`}
              />
            </button>
          );
        })}
      </div>

      {showText && rating > 0 && (
        <span className={`text-slate-800 ${textClasses[size]}`}>
          {rating.toFixed(1)}
          {reviewsCount !== undefined && (
            <span className="text-slate-500 font-normal ml-1">
              ({reviewsCount})
            </span>
          )}
        </span>
      )}
    </div>
  );
};
