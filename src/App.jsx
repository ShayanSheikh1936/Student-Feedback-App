import { useState } from "react";
import FeedbackList from "./FeedbackList";

export default function StudentFeedbackPortal() {
  const [feedback, setFeedback] = useState({
    name: "",
    email: "",
    course: "",
    semester: "",
    department: "",
    instructor: "",
    rating: "",
    feedbackText: "",
  });
  const [showResult, setShowResult] = useState(false);
  const [allFeedback, setAllFeedback] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFeedback((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setAllFeedback((prev) => [...prev, feedback]);
    setSubmitted(true);
    setShowResult(true);

    setTimeout(() => setSubmitted(false), 3000);

    setFeedback({
      name: "",
      email: "",
      course: "",
      semester: "",
      department: "",
      instructor: "",
      rating: "",
      feedbackText: "",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      {/* Animated background elements */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 mb-3">
            🎓 Student Feedback Portal
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Share your experience to help us improve teaching quality and learning environment
          </p>
        </div>

        {/* Success Message */}
        {submitted && (
          <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-6 rounded-md shadow-md animate-fadeIn">
            <div className="flex items-center">
              <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <p className="font-semibold">Feedback submitted successfully!</p>
            </div>
          </div>
        )}

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-10 transition-all duration-300 hover:shadow-2xl">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 text-white">
            <h2 className="text-xl font-bold">Share Your Feedback</h2>
            <p className="text-blue-100 text-sm">Your opinion matters to us</p>
          </div>
          
          <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div>
                <label className="block text-gray-700 font-medium mb-2" htmlFor="name">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  placeholder="John Doe"
                  required
                  value={feedback.name}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-gray-700 font-medium mb-2" htmlFor="email">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="john@example.com"
                  required
                  value={feedback.email}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                />
              </div>

              {/* Course */}
              <div>
                <label className="block text-gray-700 font-medium mb-2" htmlFor="course">
                  Course Name
                </label>
                <input
                  type="text"
                  name="course"
                  id="course"
                  placeholder="Computer Science 101"
                  required
                  value={feedback.course}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                />
              </div>

              {/* Semester */}
              <div>
                <label className="block text-gray-700 font-medium mb-2" htmlFor="semester">
                  Semester
                </label>
                <select
                  name="semester"
                  id="semester"
                  required
                  value={feedback.semester}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                >
                  <option value="">Select your Semester</option>
                  <option value="One">One</option>
                  <option value="Two">Two</option>
                  <option value="Three">Three</option>
                  <option value="Four">Four</option>
                  <option value="Five">Five</option>
                  <option value="Six">Six</option>
                  <option value="Seven">Seven</option>
                  <option value="Eight">Eight</option>
                </select>
              </div>

              {/* Department */}
              <div>
                <label className="block text-gray-700 font-medium mb-2" htmlFor="department">
                  Department
                </label>
                <select
                  name="department"
                  id="department"
                  required
                  value={feedback.department}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                >
                  <option value="">Select your Department</option>
                  <option value="CS">Computer Science</option>
                  <option value="SE">Software Engineering</option>
                  <option value="AI">Artificial Intelligence</option>
                  <option value="CE">Computer Engineering</option>
                  <option value="IT">Information Technology</option>
                </select>
              </div>

              {/* Instructor */}
              <div>
                <label className="block text-gray-700 font-medium mb-2" htmlFor="instructor">
                  Instructor
                </label>
                <input
                  type="text"
                  name="instructor"
                  id="instructor"
                  placeholder="Dr. Jane Smith"
                  required
                  value={feedback.instructor}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                />
              </div>
            </div>

            {/* Rating */}
            <div className="pt-4">
              <p className="text-gray-700 font-medium mb-3">Course Rating</p>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((num) => (
                  <label
                    key={num}
                    className="relative flex items-center justify-center cursor-pointer group"
                  >
                    <input
                      type="radio"
                      name="rating"
                      value={num}
                      checked={feedback.rating === String(num)}
                      onChange={handleChange}
                      className="absolute opacity-0 cursor-pointer"
                    />
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200
                      ${feedback.rating === String(num) 
                        ? 'bg-yellow-400 scale-110 shadow-lg' 
                        : 'bg-gray-200 group-hover:bg-yellow-200 group-hover:scale-105'}`}
                    >
                      <span className="text-xl">{num}</span>
                      <svg className="w-5 h-5 text-yellow-500 absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-opacity" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </div>
                  </label>
                ))}
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>Poor</span>
                <span>Excellent</span>
              </div>
            </div>

            {/* Feedback */}
            <div>
              <label className="block text-gray-700 font-medium mb-2" htmlFor="feedbackText">
                Your Feedback
              </label>
              <textarea
                name="feedbackText"
                id="feedbackText"
                placeholder="Please share your experience with this course and instructor..."
                rows={5}
                required
                value={feedback.feedbackText}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              />
            </div>

            <button
              disabled={submitted}
              
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-4 rounded-lg shadow-md hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-1"
            >
              Submit Feedback
            </button>
          </form>
        </div>

        {/* Feedback List */}
       
          <div className="flex items-center mb-6">
            <div className="bg-blue-100 p-3 rounded-full mr-4">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800">
              Feedback Records
            </h2>
          </div>

          {allFeedback.length === 0 ? (
            <div className="text-center py-10">
              <svg className="w-16 h-16 mx-auto text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path>
              </svg>
              <p className="text-gray-500 mt-4">No feedback submitted yet. Be the first to share your thoughts!</p>
            </div>
          ) : (
            <FeedbackList feedbacks={allFeedback} />
          )}
        </div>
       <footer className="fixed bottom-0 left-1/2 transform -translate-x-1/2 bg-gray-400 text-gray-600 p-2 rounded-t-2xl z-40 w-screen">
  <p className="text-center">
    &copy; 2025  All Rights Reserved &nbsp; &nbsp; &nbsp; Student Feedback App &nbsp; &nbsp; &nbsp; Developed By Shayan Sheikh
  </p>
</footer>

    </div>
  );
}