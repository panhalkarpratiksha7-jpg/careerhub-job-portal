import React from 'react';

function Contact() {
  return (
    <div className="min-h-screen bg-gray-100 py-16">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-xl shadow-md p-8">

          <h1 className="text-4xl font-bold text-blue-600 mb-6">
            Contact Us
          </h1>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 border rounded-lg"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 border rounded-lg"
            />

            <textarea
              placeholder="Your Message"
              rows="5"
              className="w-full p-3 border rounded-lg"
            ></textarea>

            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
              Send Message
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}

export default Contact;