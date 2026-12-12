import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import reviews from '../data/google-reviews.json';

const mapsUrl = 'https://maps.app.goo.gl/aV4V6xsbUCp4Fq8f7';

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const review = reviews[index];
  const move = (direction: number) => setIndex((index + direction + reviews.length) % reviews.length);

  return (
    <section className="py-16 md:py-24 bg-white" aria-labelledby="reviews-heading">
      <div className="container mx-auto px-5 sm:px-8">
        <div className="text-center mb-10">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary-100 text-primary-700 text-sm font-semibold tracking-wide mb-4">Patient stories</span>
          <h2 id="reviews-heading" className="text-4xl font-bold text-gray-900 mb-4">Kind words from our patients</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">A selection of five-star reviews shared on Google.</p>
        </div>
        <div className="max-w-3xl mx-auto bg-primary-50 border border-primary-100 rounded-2xl p-6 sm:p-10">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="flex gap-1" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, i) => <Star key={i} className="w-5 h-5 text-primary-500 fill-primary-500" />)}</div>
            <span className="text-sm text-gray-600">{index + 1} / {reviews.length}</span>
          </div>
          <div aria-live="polite">
            <blockquote className="text-gray-700 text-lg leading-relaxed whitespace-pre-line">“{review.text}”</blockquote>
            {review.excerpt && <p className="text-sm text-gray-500 mt-3">Excerpt from a longer review</p>}
            <p className="font-semibold text-primary-900 mt-6">{review.name}</p>
            <p className="text-sm text-gray-600 mt-1">Google review</p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-5 mt-8 pt-6 border-t border-primary-200">
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700 hover:text-primary-900">Read reviews on Google <ArrowUpRight size={16} /></a>
            <div className="flex gap-2">
              <button type="button" onClick={() => move(-1)} aria-label="Previous review" className="w-10 h-10 rounded-full bg-white border border-primary-200 flex items-center justify-center hover:bg-primary-100"><ChevronLeft size={20} /></button>
              <button type="button" onClick={() => move(1)} aria-label="Next review" className="w-10 h-10 rounded-full bg-white border border-primary-200 flex items-center justify-center hover:bg-primary-100"><ChevronRight size={20} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
