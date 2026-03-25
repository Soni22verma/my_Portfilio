import React from 'react';
import profile from '../assets/s1.jpeg'


const HeroSection = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 flex items-center justify-center px-6">
            <div className="max-w-6xl mx-auto w-full">
                <div className="flex flex-col md:flex-row items-center gap-12">

                    {/* Left Column - Text Content */}
                    <div className="flex-1 text-center md:text-left">
                        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-4">
                            Soni Verma
                        </h1>
                        <div className="w-20 h-1 bg-blue-600 rounded-full mx-auto md:mx-0 mb-6"></div>
                        <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                            Passionate full Stack web Developer
                        </p>
                        <p className="text-gray-500 max-w-lg mx-auto md:mx-0 mb-8">
                            I am a motivated MERN Stack Developer with hands-on experience in building
                            modern, responsive web applications. I specialize in React.js, Node.js, and MongoDB,
                            and enjoy creating clean, efficient, and user-friendly interfaces. I am passionate
                            about learning new technologies and turning ideas into impactful digital solutions.
                        </p>

                        {/* Social Links */}
                        <div className="flex justify-center md:justify-start space-x-4">
                            <a
                                href="https://www.linkedin.com/in/soni-verma-09b562313"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 text-gray-600 hover:text-blue-600 transition-colors"
                            >
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.979 0 1.771-.773 1.771-1.729V1.729C24 .774 23.204 0 22.225 0z" />
                                </svg>
                            </a>
                            <a
                                href="https://github.com/Soni22verma"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
                            >
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.604-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                </svg>
                            </a>
                            <a
                                href="mailto:soni.verma@example.com"
                                className="p-2 text-gray-600 hover:text-red-500 transition-colors"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Right Column - Profile Image */}
                    <div className="flex-1 flex justify-center">
                        <div className="relative">
                            {/* Decorative Circles */}
                            <div className="absolute -top-4 -left-4 w-24 h-24 bg-blue-200 rounded-full opacity-60 -z-10"></div>
                            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-purple-200 rounded-full opacity-60 -z-10"></div>

                            {/* Main Image */}
                            <div className="w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-white shadow-2xl">
                                <img
                                    src={profile}
                                    alt="Soni Verma"
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Optional Badge */}
                            <div className="absolute bottom-8 -right-4 bg-white rounded-full shadow-lg px-4 py-2">
                                <p className="text-sm font-semibold text-gray-800">Available for work</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HeroSection;