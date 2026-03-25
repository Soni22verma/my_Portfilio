// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const Navbar = () => {
//   const navigate = useNavigate();
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   const user = JSON.parse(localStorage.getItem("user"));

//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     localStorage.removeItem("token");
//     navigate("/login");
//   };

//   return (
//     <nav className="bg-white shadow-lg sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
          
//           {/* Logo */}
//           <div 
//             className="flex items-center cursor-pointer group"
//             onClick={() => navigate("/")}
//           >
            
//             <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//               MyPortfolio
//             </h1>
//           </div>

//           {/* Desktop Menu */}
//           <div className="hidden md:flex items-center gap-6">
//             {/* Navigation Links */}
//             <div className="flex gap-6 mr-4">
              
//               <button
//                 onClick={() => navigate("/contact")}
//                 className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
//               >
//                 Contact
//               </button>
//             </div>

            
//             {user ? (
//               <div className="flex items-center gap-3">
//                 <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-full">
//                   <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
//                     {user.name?.charAt(0).toUpperCase()}
//                   </div>
//                   <span className="text-gray-700 font-medium hidden lg:block">
//                     {user.name}
//                   </span>
//                 </div>
//                 <button
//                   onClick={handleLogout}
//                   className="px-4 py-2 border border-red-500 text-red-500 rounded-full hover:bg-red-500 hover:text-white transition-all duration-300 font-medium"
//                 >
//                   Logout
//                 </button>
//               </div>
//             ) : (
//               <div className="flex gap-3">
//                 <button
//                   className="px-5 py-2 border border-blue-600 text-blue-600 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300 font-medium"
//                 >
//                   Login
//                 </button>
//                 <button
//                   onClick={() => navigate("/singup")}
//                   className="px-5 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full hover:shadow-lg transition-all duration-300 font-medium"
//                 >
//                   Sign Up
//                 </button>
//               </div>
//             )}
//           </div>

//           {/* Mobile Menu Button */}
//           <div className="md:hidden">
//             <button
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//               className="text-gray-600 hover:text-gray-900 focus:outline-none"
//             >
//               <svg
//                 className="w-6 h-6"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 {isMenuOpen ? (
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M6 18L18 6M6 6l12 12"
//                   />
//                 ) : (
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M4 6h16M4 12h16M4 18h16"
//                   />
//                 )}
//               </svg>
//             </button>
//           </div>
//         </div>

       
//         {isMenuOpen && (
//           <div className="md:hidden py-4 border-t border-gray-200">
//             <div className="flex flex-col gap-3">
             
              
//               <button
//                 onClick={() => {
//                   navigate("/skills");
//                   setIsMenuOpen(false);
//                 }}
//                 className="text-gray-600 hover:text-blue-600 transition-colors px-3 py-2 rounded-lg hover:bg-gray-50"
//               >
//                 Skills
//               </button>
//               <button
//                 onClick={() => {
//                   navigate("/contact");
//                   setIsMenuOpen(false);
//                 }}
//                 className="text-gray-600 hover:text-blue-600 transition-colors px-3 py-2 rounded-lg hover:bg-gray-50"
//               >
//                 Contact
//               </button>
              
//               {user ? (
//                 <>
//                   <div className="flex items-center gap-2 px-3 py-2">
//                     <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
//                       {user.name?.charAt(0).toUpperCase()}
//                     </div>
//                     <span className="text-gray-700 font-medium">{user.name}</span>
//                   </div>
//                   <button
//                     onClick={handleLogout}
//                     className="mx-3 px-4 py-2 border border-red-500 text-red-500 rounded-full hover:bg-red-500 hover:text-white transition-all"
//                   >
//                     Logout
//                   </button>
//                 </>
//               ) : (
//                 <>
//                   <button
//                     onClick={() => {
//                       navigate("/login");
//                       setIsMenuOpen(false);
//                     }}
//                     className="mx-3 px-4 py-2 border border-blue-600 text-blue-600 rounded-full hover:bg-blue-600 hover:text-white transition-all"
//                   >
//                     Login
//                   </button>
//                   <button
//                     onClick={() => {
//                       navigate("/signup");
//                       setIsMenuOpen(false);
//                     }}
//                     className="mx-3 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full hover:shadow-lg transition-all"
//                   >
//                     Sign Up
//                   </button>
//                 </>
//               )}
//             </div>
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;