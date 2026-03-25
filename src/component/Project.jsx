import React from 'react';

const ProjectShowcase = () => {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Developed a fully functional e-commerce web application using React.js. Implemented features like product listing, product details, and cart functionality with a user-friendly interface. Collaborated in a team environment and used Git for version control to manage the project efficiently."
    },
    {
      id: 2,
      title: "Job Portal Platform",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Developed a Job Portal web application using React.js for job seekers and recruiters. Implemented features like job listings, job search, and dynamic user interface. Integrated REST APIs for seamless data handling and collaborated with backend developers to enhance functionality and performance."
    },
    {
      id: 3,
      title: "College-Duniya",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Developed a College Duniya web application to help students explore colleges, courses, and related information in a user-friendly interface. Implemented features like college search, detailed listings, and responsive design using React.js. Integrated REST APIs for dynamic data handling and ensured smooth user experience across devices."
    },
    
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            My Creative Work
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore a collection of projects that showcase my skills in design and development
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div 
              key={project.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex items-center justify-between">
                 
                  <div className="flex space-x-2">
                    <span className="text-xs text-gray-400">React</span>
                    <span className="text-xs text-gray-400">•</span>
                    <span className="text-xs text-gray-400">Tailwind</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      
      </div>

      {/* Decorative Elements */}
      <div className="fixed bottom-0 left-0 w-64 h-64 bg-blue-200 rounded-full filter blur-3xl opacity-20 -z-10"></div>
      <div className="fixed top-0 right-0 w-96 h-96 bg-purple-200 rounded-full filter blur-3xl opacity-20 -z-10"></div>
    </div>
  );
};

export default ProjectShowcase;