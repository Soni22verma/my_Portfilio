import React from 'react';

const SkillsPage = () => {
  const skills = [
    { name: "React", icon: "⚛️", color: "bg-blue-500" },
    { name: "Node.js", icon: "💚", color: "bg-green-500" },
    { name: "Express", icon: "🚀", color: "bg-gray-700" },
    { name: "MongoDB", icon: "🍃", color: "bg-green-600" },
    { name: "JavaScript", icon: "🟡", color: "bg-yellow-500" },
    { name: "HTML5", icon: "📄", color: "bg-orange-500" },
    { name: "CSS3", icon: "🎨", color: "bg-blue-400" },
    { name: "TailwindCSS", icon: "🌊", color: "bg-teal-500" },
    { name: "Communication", icon: "💬", color: "bg-purple-500" },
    { name: "Teamwork", icon: "🤝", color: "bg-pink-500" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center py-16 px-6">
      <div className="max-w-5xl mx-auto w-full">
        
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            My Skills
          </h1>
          <p className="text-gray-600">Technologies I work with</p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl p-5 text-center shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
              <div className={`w-14 h-14 ${skill.color} rounded-full flex items-center justify-center text-2xl mx-auto mb-3 shadow-lg group-hover:scale-110 transition-transform`}>
                {skill.icon}
              </div>
              <h3 className="font-semibold text-gray-800 text-sm">
                {skill.name}
              </h3>
            </div>
          ))}
        </div>

        {/* Simple Footer Message */}
        <div className="text-center mt-10">
          <p className="text-gray-500 text-sm">
            Always learning & growing 🚀
          </p>
        </div>
      </div>
    </div>
  );
};

export default SkillsPage;