import React from 'react';
import profile from '../assets/s2.jpeg'

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-50 flex items-center justify-center py-16 px-6">
      <div className="max-w-6xl mx-auto w-full">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-3">About Me</h1>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column - Image */}
          <div className="relative flex justify-center">
            <div className="relative">
              <div className="w-80 h-80 rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={profile}
                  alt="Soni Verma"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-5 -left-5 w-24 h-24 bg-blue-200 rounded-full -z-10 opacity-60"></div>
              <div className="absolute -bottom-5 -right-5 w-32 h-32 bg-purple-200 rounded-full -z-10 opacity-60"></div>
            </div>
          </div>

        
          <div className="space-y-6">
           

            <p className="text-gray-600 leading-relaxed">
              I'm a passionate Full Stack Developer with expertise in building modern web applications. 
              I love creating beautiful, functional, and user-friendly digital experiences.
            </p>

         
            <div className="grid grid-cols-2 gap-4 py-4">
              <div>
                <p className="text-gray-500 text-sm">📍 Location</p>
                <p className="text-gray-800 font-medium">India</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">💼 Experience</p>
                <p className="text-gray-800 font-medium">6 month internship</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">📧 Email</p>
                <p className="text-gray-800 font-medium">soni2026verma@gmail.com.com</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">🎓 Education</p>
                <p className="text-gray-800 font-medium">Diploma</p>
              </div>
            </div>

            {/* Quote or Motto */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-5 rounded-xl border border-blue-100">
              <p className="text-gray-700 italic">
                "Code is like humor. When you have to explain it, it's bad."
              </p>
            </div>

           
          </div>
        </div>

        
      </div>
    </div>
  );
};

export default AboutPage;