import React from 'react';

const WelcomeScreen: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center px-6">
      <div className="w-20 h-20 bg-socratic-100 rounded-full flex items-center justify-center mb-6 shadow-inner">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-socratic-600">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
        </svg>
      </div>
      <h1 className="text-3xl font-serif text-slate-800 mb-3">The Socratic Tutor</h1>
      <p className="text-slate-500 max-w-md mx-auto mb-8 leading-relaxed">
        I am here to help you <strong>understand</strong>, not just to give you answers.
        Ask me a question about Math, Science, History, or Code, and let's solve it together.
      </p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg w-full">
        <div className="p-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-600 text-left shadow-sm">
          "Help me write an essay on Hamlet."
        </div>
        <div className="p-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-600 text-left shadow-sm">
          "How do I solve for x in 2x + 4 = 12?"
        </div>
        <div className="p-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-600 text-left shadow-sm">
          "Explain photosynthesis simply."
        </div>
        <div className="p-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-600 text-left shadow-sm">
          "Why is my Python loop infinite?"
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
