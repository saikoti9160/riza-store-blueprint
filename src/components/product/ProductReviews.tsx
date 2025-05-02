
import React, { useState } from 'react';
import { useProductReviews, Review } from '@/hooks/useProductReviews';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Star, StarHalf, StarOff, Trash } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { toast } from 'sonner';
import { format } from 'date-fns';

interface ProductReviewsProps {
  productId: string;
}

const ProductReviews: React.FC<ProductReviewsProps> = ({ productId }) => {
  const { reviews, loading, error, averageRating, addReview, deleteReview } = useProductReviews(productId);
  const { currentUser } = useAuth();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [name, setName] = useState(currentUser?.displayName || '');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!currentUser) {
      toast.error('Please sign in to leave a review');
      return;
    }
    
    if (rating < 1 || rating > 5) {
      toast.error('Please select a rating between 1 and 5');
      return;
    }
    
    if (!comment.trim()) {
      toast.error('Please enter a review comment');
      return;
    }
    
    setIsSubmitting(true);
    const success = await addReview(rating, comment, name);
    
    if (success) {
      setRating(5);
      setComment('');
    }
    
    setIsSubmitting(false);
  };
  
  const handleRatingChange = (newRating: number) => {
    setRating(newRating);
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating - fullStars >= 0.5;
    
    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Star key={i} className="fill-yellow-500 text-yellow-500 h-5 w-5" />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(<StarHalf key={i} className="text-yellow-500 h-5 w-5" />);
      } else {
        stars.push(<StarOff key={i} className="text-gray-300 h-5 w-5" />);
      }
    }
    
    return <div className="flex items-center">{stars}</div>;
  };

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'MMM dd, yyyy');
    } catch (error) {
      return 'Invalid date';
    }
  };

  const userCanDeleteReview = (review: Review) => {
    return currentUser && (currentUser.uid === review.userId || currentUser.email === 'admin@example.com');
  };

  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="h-4 bg-gray-200 rounded mb-4 w-1/3"></div>
        <div className="h-20 bg-gray-200 rounded mb-4"></div>
        <div className="h-20 bg-gray-200 rounded"></div>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <h2 className="font-playfair text-2xl mb-4 flex items-center">
        Reviews 
        <span className="text-sm ml-2 bg-riza-brown text-white px-2 py-1 rounded-full">
          {reviews.length}
        </span>
      </h2>
      
      {error && (
        <p className="text-red-500 mb-4">{error}</p>
      )}
      
      {reviews.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center mb-2">
            <div className="mr-2">{renderStars(averageRating)}</div>
            <span className="text-lg font-medium">{averageRating.toFixed(1)}</span>
            <span className="text-gray-500 text-sm ml-2">({reviews.length} reviews)</span>
          </div>
        </div>
      )}
      
      {/* Review Form */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="text-lg">Write a Review</CardTitle>
        </CardHeader>
        <CardContent>
          {currentUser ? (
            <form onSubmit={handleSubmitReview}>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Your Rating</label>
                <div className="flex space-x-1">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => handleRatingChange(star)}
                      className="focus:outline-none"
                    >
                      {star <= rating ? (
                        <Star className="h-6 w-6 fill-yellow-500 text-yellow-500" />
                      ) : (
                        <StarOff className="h-6 w-6 text-gray-300" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="mb-4">
                <label htmlFor="name" className="block text-sm font-medium mb-2">Your Name</label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full p-2 border rounded-md"
                />
              </div>
              
              <div className="mb-4">
                <label htmlFor="comment" className="block text-sm font-medium mb-2">Your Review</label>
                <Textarea
                  id="comment"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={4}
                  placeholder="Share your experience with this product"
                  className="w-full"
                />
              </div>
              
              <Button 
                type="submit"
                className="w-full md:w-auto bg-riza-brown hover:bg-riza-brown/90"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Review'}
              </Button>
            </form>
          ) : (
            <div className="text-center p-4">
              <p className="text-gray-600 mb-3">Please sign in to leave a review</p>
              <Button 
                onClick={() => window.location.href = '/signin'}
                className="bg-riza-brown hover:bg-riza-brown/90"
              >
                Sign In
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
      
      {/* Reviews List */}
      {reviews.length > 0 ? (
        <div className="space-y-4">
          {reviews.map((review: Review) => (
            <Card key={review.id} className="shadow-sm">
              <CardContent className="pt-6">
                <div className="flex justify-between mb-2">
                  <div className="flex flex-col">
                    <span className="font-medium">{review.userName}</span>
                    <span className="text-gray-500 text-sm">{formatDate(review.createdAt)}</span>
                  </div>
                  {renderStars(review.rating)}
                </div>
                <p className="text-gray-700 mt-2">{review.comment}</p>
              </CardContent>
              {userCanDeleteReview(review) && (
                <CardFooter className="flex justify-end pt-0">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => deleteReview(review.id)}
                    className="text-red-500 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash className="h-4 w-4 mr-1" />
                    Delete
                  </Button>
                </CardFooter>
              )}
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 bg-gray-50 rounded-lg">
          <p className="text-gray-500">No reviews yet. Be the first to review this product!</p>
        </div>
      )}
    </div>
  );
};

export default ProductReviews;
