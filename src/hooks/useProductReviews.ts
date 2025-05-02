
import { useState, useEffect } from 'react';
import { collection, addDoc, getDocs, query, where, orderBy, deleteDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export const useProductReviews = (productId: string) => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [averageRating, setAverageRating] = useState<number>(0);
  const { currentUser } = useAuth();
  
  const fetchReviews = async () => {
    try {
      setLoading(true);
      const reviewsRef = collection(db, 'reviews');
      const q = query(
        reviewsRef, 
        where('productId', '==', productId),
        orderBy('createdAt', 'desc')
      );
      
      const querySnapshot = await getDocs(q);
      const reviewsList = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Review[];
      
      setReviews(reviewsList);
      
      // Calculate average rating
      if (reviewsList.length > 0) {
        const totalRating = reviewsList.reduce((sum, review) => sum + review.rating, 0);
        setAverageRating(totalRating / reviewsList.length);
      }
      
      setError(null);
    } catch (err) {
      console.error('Error fetching reviews:', err);
      setError('Failed to load reviews');
    } finally {
      setLoading(false);
    }
  };
  
  const addReview = async (rating: number, comment: string, userName: string = 'Anonymous') => {
    if (!currentUser) {
      toast.error('You must be logged in to leave a review');
      return false;
    }
    
    try {
      const newReview = {
        productId,
        userId: currentUser.uid,
        userName: userName || currentUser.displayName || 'Anonymous User',
        rating,
        comment,
        createdAt: new Date().toISOString()
      };
      
      await addDoc(collection(db, 'reviews'), newReview);
      await fetchReviews(); // Refresh reviews
      toast.success('Review added successfully');
      return true;
    } catch (err) {
      console.error('Error adding review:', err);
      toast.error('Failed to add review');
      return false;
    }
  };
  
  const deleteReview = async (reviewId: string) => {
    if (!currentUser) {
      toast.error('You must be logged in to delete a review');
      return;
    }
    
    try {
      await deleteDoc(doc(db, 'reviews', reviewId));
      await fetchReviews(); // Refresh reviews
      toast.success('Review deleted successfully');
    } catch (err) {
      console.error('Error deleting review:', err);
      toast.error('Failed to delete review');
    }
  };
  
  useEffect(() => {
    if (productId) {
      fetchReviews();
    }
  }, [productId]);
  
  return {
    reviews,
    loading,
    error,
    averageRating,
    addReview,
    deleteReview,
    fetchReviews
  };
};
