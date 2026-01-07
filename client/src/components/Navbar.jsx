import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/dashboard" className="text-xl font-bold text-blue-600">
                            CMS Dashboard
                        </Link>

                        <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                            {/* Standard Link for both Admin and Staff */}
                            <Link to="/dashboard" className="text-gray-900 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">
                                Complaints
                            </Link>

                            {/* Admin-Only Management Links */}
                            {user?.role === 'admin' && (
                                <>
                                    {/* <Link to="/create-complaint" className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">
                                        Log New Complaint
                                    </Link> */}
                                    <Link to="/admin-panel" className="text-gray-500 hover:text-gray-700 px-3 py-2 text-sm font-medium">
                                        Add Staff
                                    </Link>
                                    <Link to="/staff-management" className="text-gray-500 hover:text-gray-700 px-3 py-2 text-sm font-medium">
                                        View All Staff
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center space-x-4">
                        {/* User Profile Badge */}
                        <div className="flex flex-col items-end mr-2">
                            <span className="text-xs font-bold text-blue-600 uppercase tracking-wide">
                                {user?.role}
                            </span>
                            <span className="text-sm text-gray-700 font-medium">
                                {user?.name}
                            </span>
                        </div>
                        
                        <button
                            onClick={handleLogout}
                            className="bg-red-50 text-red-600 hover:bg-red-600 hover:text-white px-4 py-2 rounded-lg text-sm font-bold transition-all duration-200"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;





// import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';

// const Navbar = () => {
//     const { user, logout } = useAuth();
//     const navigate = useNavigate();

//     const handleLogout = () => {
//         logout();
//         navigate('/login');
//     };

//     return (
//         <nav className="bg-white shadow-md">
//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <div className="flex justify-between h-16">
//                     <div className="flex items-center">
//                         <Link to="/dashboard" className="text-xl font-bold text-blue-600">
//                             CMS Dashboard
//                         </Link>

//                         <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
//                             <Link to="/dashboard" className="text-gray-900 px-3 py-2 text-sm font-medium">
//                                 Complaints
//                             </Link>

                           

//                             {/* Conditional Link: Only show to Admins */}
//                             {user?.role === 'admin' && (
//                                 <>
//                                     <Link to="/admin-panel" className="text-gray-500 hover:text-gray-700 px-3 py-2 text-sm font-medium">
//                                         Add Staff
//                                     </Link>
//                                     <Link to="/staff-management" className="text-gray-500 hover:text-gray-700 px-3 py-2 text-sm font-medium">
//                                         View All Staff
//                                     </Link>
//                                 </>
//                             )}
//                         </div>
//                     </div>

//                     <div className="flex items-center space-x-4">
//                         <span className="text-sm text-gray-700 bg-gray-100 px-3 py-1 rounded-full capitalize">
//                             {user?.role}: {user?.name}
//                         </span>
//                         <button
//                             onClick={handleLogout}
//                             className="text-sm font-medium text-red-600 hover:text-red-800 transition-colors"
//                         >
//                             Logout
//                         </button>
//                     </div>
//                 </div>
//             </div>
//         </nav>
//     );
// };

// export default Navbar;