import React, { useState } from 'react';
import { Star, MessageSquare } from 'lucide-react';

const Feedback: React.FC = () => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
    }, 500);
  };

  if (submitted) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-slate-950 px-4">
        <div className="bg-slate-900 p-8 rounded-2xl shadow-lg border border-slate-800 text-center max-w-md w-full">
          <div className="w-16 h-16 bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <Star className="h-8 w-8 text-green-500 fill-current" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Thank You!</h2>
          <p className="text-slate-400 mb-6">Your feedback is incredibly valuable to us and helps us improve our services.</p>
          <button 
            onClick={() => { setSubmitted(false); setRating(0); setComment(''); }}
            className="text-brand-400 font-medium hover:underline"
          >
            Submit another response
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-950 min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-2xl shadow-lg border border-slate-800 overflow-hidden">
          <div className="bg-brand-700 px-8 py-8 text-center">
            <MessageSquare className="h-12 w-12 text-white/80 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-white">We Value Your Feedback</h1>
            <p className="text-brand-100 mt-2">Help us serve you better</p>
          </div>
          
          <form onSubmit={handleSubmit} className="p-8 md:p-10 space-y-8">
            <div className="text-center">
              <label className="block text-lg font-medium text-white mb-4">
                How would you rate your experience with BigWize?
              </label>
              <div className="flex justify-center space-x-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="focus:outline-none transition-transform hover:scale-110"
                  >
                    <Star 
                      className={`h-10 w-10 ${
                        (hoverRating || rating) >= star ? 'text-yellow-400 fill-current' : 'text-slate-600'
                      }`} 
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="feedback" className="block text-sm font-medium text-slate-300 mb-2">
                Please share your thoughts, suggestions, or concerns:
              </label>
              <textarea
                id="feedback"
                rows={5}
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none resize-none placeholder-slate-500"
                placeholder="What did we do well? What can we improve?"
              ></textarea>
            </div>

            <div className="flex justify-center">
              <button
                type="submit"
                disabled={rating === 0}
                className={`px-10 py-3 rounded-full font-semibold text-white shadow-lg transition-all ${
                  rating === 0 
                    ? 'bg-slate-700 cursor-not-allowed text-slate-400' 
                    : 'bg-brand-600 hover:bg-brand-700 hover:-translate-y-1'
                }`}
              >
                Submit Feedback
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Feedback;