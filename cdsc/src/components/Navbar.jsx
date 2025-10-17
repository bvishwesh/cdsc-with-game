// below is 1st
// import React, { useState, useEffect } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { motion } from 'framer-motion';
// import { useAuth } from '../context/AuthContext';
// import { useGamification } from '../context/GamificationContext';
// import { CampusCoinsDisplay } from './CampusCoins';
// import { NotificationCenter } from './Notifications';

// const Navbar = () => {
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [showUserMenu, setShowUserMenu] = useState(false);
//   const { user, signOut } = useAuth();
//   const { campusCoins } = useGamification();
//   const navigate = useNavigate();

//   useEffect(() => {
//     const handleScroll = () => {
//       if (window.scrollY > 10) {
//         setIsScrolled(true);
//       } else {
//         setIsScrolled(false);
//       }
//     };

//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   return (
//     <motion.nav
//       initial={{ y: -100 }}
//       animate={{ y: 0 }}
//       transition={{ type: 'spring', stiffness: 120, damping: 20 }}
//       className={`fixed w-full z-50 transition-all duration-300 ${
//         isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
//       }`}
//     >
//       <div className="container mx-auto px-4 flex justify-between items-center">
//         <Link to="/" className="flex items-center space-x-2">
//           <motion.div
//             whileHover={{ rotate: 10, scale: 1.1 }}
//             transition={{ type: 'spring', stiffness: 300 }}
//           >
//             <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//               <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#4F46E5" />
//               <path d="M2 17L12 22L22 17V7L12 12L2 7V17Z" fill="#818CF8" fillOpacity="0.5" />
//             </svg>
//           </motion.div>
//           <span className="text-xl font-display font-bold text-gray-800">CampusCart</span>
//         </Link>

//         {/* Desktop Menu */}
//         <div className="hidden md:flex items-center space-x-8">
//           <NavLink to="/explore">Explore</NavLink>
//           <NavLink to="/sell">Sell</NavLink>
//           <NavLink to="/trades">Trades</NavLink>
//           <NavLink to="/messages">Messages</NavLink>
          
//           {user ? (
//             <div className="flex items-center space-x-4">
//               {/* Notification Center */}
//               <NotificationCenter />
              
//               {/* CampusCoins Display */}
//               <CampusCoinsDisplay size="small" showLabel={false} />
              
//               {/* User Menu */}
//               <div className="relative">
//                 <button
//                   onClick={() => setShowUserMenu(!showUserMenu)}
//                   className="flex items-center space-x-2 text-gray-700 hover:text-gray-900"
//                 >
//                   <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white font-medium">
//                     {user.name?.charAt(0) || 'U'}
//                   </div>
//                   <span className="font-medium">{user.name}</span>
//                   <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//                   </svg>
//                 </button>
                
//                 {showUserMenu && (
//                   <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
//                     <div className="px-4 py-2 text-sm text-gray-500 border-b">
//                       {user.college?.name}
//                     </div>
//                     <Link
//                       to="/profile"
//                       className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
//                       onClick={() => setShowUserMenu(false)}
//                     >
//                       Profile
//                     </Link>
//                     <Link
//                       to="/my-listings"
//                       className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
//                       onClick={() => setShowUserMenu(false)}
//                     >
//                       My Listings
//                     </Link>
//                     <button
//                       onClick={() => {
//                         signOut();
//                         setShowUserMenu(false);
//                         navigate('/');
//                       }}
//                       className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
//                     >
//                       Sign Out
//                     </button>
//                   </div>
//                 )}
//               </div>
//             </div>
//           ) : (
//             <motion.div
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//             >
//               <Link to="/login" className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors">
//                 Sign In
//               </Link>
//             </motion.div>
//           )}
//         </div>

//         {/* Mobile Menu Button */}
//         <div className="md:hidden">
//           <button
//             onClick={() => setIsMenuOpen(!isMenuOpen)}
//             className="text-gray-700 focus:outline-none"
//           >
//             <svg
//               className="w-6 h-6"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//               xmlns="http://www.w3.org/2000/svg"
//             >
//               {isMenuOpen ? (
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M6 18L18 6M6 6l12 12"
//                 />
//               ) : (
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M4 6h16M4 12h16M4 18h16"
//                 />
//               )}
//             </svg>
//           </button>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isMenuOpen && (
//         <motion.div
//           initial={{ opacity: 0, height: 0 }}
//           animate={{ opacity: 1, height: 'auto' }}
//           exit={{ opacity: 0, height: 0 }}
//           transition={{ duration: 0.3 }}
//           className="md:hidden bg-white shadow-lg"
//         >
//           <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
//             <MobileNavLink to="/explore" onClick={() => setIsMenuOpen(false)}>
//               Explore
//             </MobileNavLink>
//             <MobileNavLink to="/sell" onClick={() => setIsMenuOpen(false)}>
//               Sell
//             </MobileNavLink>
//             <MobileNavLink to="/trades" onClick={() => setIsMenuOpen(false)}>
//               Trades
//             </MobileNavLink>
//             <MobileNavLink to="/messages" onClick={() => setIsMenuOpen(false)}>
//               Messages
//             </MobileNavLink>
            
//             {user ? (
//               <>
//                 <div className="flex items-center justify-between py-2 border-t border-gray-200">
//                   <span className="font-medium">{user.name}</span>
//                   <CampusCoinsDisplay size="small" showLabel={false} />
//                 </div>
//                 <MobileNavLink to="/profile" onClick={() => setIsMenuOpen(false)}>
//                   Profile
//                 </MobileNavLink>
//                 <MobileNavLink to="/my-listings" onClick={() => setIsMenuOpen(false)}>
//                   My Listings
//                 </MobileNavLink>
//                 <button
//                   onClick={() => {
//                     signOut();
//                     setIsMenuOpen(false);
//                     navigate('/');
//                   }}
//                   className="text-left text-gray-700 font-medium py-2 hover:text-gray-900 transition-colors"
//                 >
//                   Sign Out
//                 </button>
//               </>
//             ) : (
//               <Link
//                 to="/login"
//                 onClick={() => setIsMenuOpen(false)}
//                 className="bg-indigo-600 text-white px-4 py-2 rounded-md text-center hover:bg-indigo-700 transition-colors"
//               >
//                 Sign In
//               </Link>
//             )}
//           </div>
//         </motion.div>
//       )}
//     </motion.nav>
//   );
// };

// const NavLink = ({ to, children }) => (
//   <Link
//     to={to}
//     className="relative text-gray-700 font-medium hover:text-primary transition-colors group"
//   >
//     {children}
//     <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
//   </Link>
// );

// const MobileNavLink = ({ to, onClick, children }) => (
//   <Link
//     to={to}
//     onClick={onClick}
//     className="text-gray-700 font-medium py-2 hover:text-primary transition-colors"
//   >
//     {children}
//   </Link>
// );

// export default Navbar;






import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useGamification } from '../context/GamificationContext';
import { CampusCoinsDisplay } from './CampusCoins';
import { NotificationCenter } from './Notifications';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { user, signOut } = useAuth();
  const { campusCoins } = useGamification();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const mascotSrc = 'WhatsApp_Image_2025-10-18_at_03.21.54_dee51d06-removebg-preview.png'; 

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#FFE066] shadow-md py-2' : 'bg-[#FFE066] py-4'
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="hidden md:flex items-center space-x-8">
          <NavLink to="/explore">Explore</NavLink>
          <NavLink to="/sell">Sell</NavLink>
          <NavLink to="/buy">Buy</NavLink>
        </div>

        <Link to="/" className="flex items-center">
          <motion.div
            whileHover={{ rotate: 10, scale: 1.1 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <img src={mascotSrc} alt="Mascot" className="h-10 w-auto" /> 
          </motion.div>
        </Link>

        <div className="hidden md:flex items-center space-x-8">
          <NavLink to="/trades">Trades</NavLink>
          <NavLink to="/messages">Messages</NavLink>
          
          {user ? (
            <div className="flex items-center space-x-4">
              <NotificationCenter />
              
              <CampusCoinsDisplay size="small" showLabel={false} />
              
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-2 text-gray-700 hover:text-gray-900"
                >
                  <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white font-medium">
                    {user.name?.charAt(0) || 'U'}
                  </div>
                  <span className="font-medium">{user.name}</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                    <div className="px-4 py-2 text-sm text-gray-500 border-b">
                      {user.college?.name}
                    </div>
                    <Link
                      to="/profile"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setShowUserMenu(false)}
                    >
                      Profile
                    </Link>
                    <Link
                      to="/my-listings"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setShowUserMenu(false)}
                    >
                      My Listings
                    </Link>
                    <button
                      onClick={() => {
                        signOut();
                        setShowUserMenu(false);
                        navigate('/');
                      }}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link 
                to="/login" 
                className="bg-[#FFD100] text-black font-bold px-4 py-2 rounded-md hover:brightness-90 transition-colors uppercase"
              >
                SIGN IN
              </Link>
            </motion.div>
          )}
          <NavLink to="/more">More</NavLink>
        </div>

        <div className="md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-gray-700 focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-white shadow-lg"
        >
          <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
            <MobileNavLink to="/explore" onClick={() => setIsMenuOpen(false)}>
              Explore
            </MobileNavLink>
            <MobileNavLink to="/sell" onClick={() => setIsMenuOpen(false)}>
              Sell
            </MobileNavLink>
            <MobileNavLink to="/buy" onClick={() => setIsMenuOpen(false)}>
              Buy
            </MobileNavLink>
            <MobileNavLink to="/trades" onClick={() => setIsMenuOpen(false)}>
              Trades
            </MobileNavLink>
            <MobileNavLink to="/messages" onClick={() => setIsMenuOpen(false)}>
              Messages
            </MobileNavLink>
            <MobileNavLink to="/more" onClick={() => setIsMenuOpen(false)}>
              More
            </MobileNavLink>
            
            {user ? (
              <>
                <div className="flex items-center justify-between py-2 border-t border-gray-200">
                  <span className="font-medium">{user.name}</span>
                  <CampusCoinsDisplay size="small" showLabel={false} /> 
                </div>
                <MobileNavLink to="/profile" onClick={() => setIsMenuOpen(false)}>
                  Profile
                </MobileNavLink>
                <MobileNavLink to="/my-listings" onClick={() => setIsMenuOpen(false)}>
                  My Listings
                </MobileNavLink>
                <button
                  onClick={() => {
                    signOut();
                    setIsMenuOpen(false);
                    navigate('/');
                  }}
                  className="text-left text-gray-700 font-medium py-2 hover:text-gray-900 transition-colors"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <Link
                to="/login"
                onClick={() => setIsMenuOpen(false)}
                className="bg-[#FFD100] text-black font-bold px-4 py-2 rounded-md text-center hover:brightness-90 transition-colors uppercase"
              >
                SIGN IN
              </Link>
            )}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

const NavLink = ({ to, children }) => (
  <Link
    to={to}
    className="relative text-black font-bold hover:text-gray-700 transition-colors group uppercase" 
  >
    {children}
  </Link>
);

const MobileNavLink = ({ to, onClick, children }) => (
  <Link
    to={to}
    onClick={onClick}
    className="text-gray-800 font-medium py-2 hover:text-black transition-colors" 
  >
    {children}
  </Link>
);

export default Navbar;