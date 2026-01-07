import { useEffect, useState } from 'react';
import API from '../services/api';
import Navbar from '../components/Navbar';

const StaffManagement = () => {
    const [staff, setStaff] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    const fetchStaff = async () => {
        try {
            const { data } = await API.get('/auth/users');
            setStaff(data);
        } catch (err) {
            console.error("Failed to fetch staff list", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStaff();
    }, []);

    const handleDelete = async (id, name) => {
        if (window.confirm(`Are you sure you want to delete ${name}? This action cannot be undone.`)) {
            try {
                await API.delete(`/auth/users/${id}`);
                // Refresh the list after deletion
                setStaff(staff.filter(s => s._id !== id));
            } catch (err) {
                alert(err.response?.data?.message || "Failed to delete user");
            }
        }
    };

    const filteredStaff = staff.filter(s => 
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                
                {/* Header and Search */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Staff Management</h1>
                        <p className="text-sm text-gray-500 mt-1">Manage team members and account permissions.</p>
                    </div>
                    
                    <input 
                        type="text" 
                        placeholder="Search by name or email..."
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none w-full md:w-64"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="bg-white shadow-sm rounded-xl border border-gray-200 overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200 text-left">
                        <thead className="bg-gray-50 text-gray-500 text-xs uppercase font-bold tracking-wider">
                            <tr>
                                <th className="px-6 py-4">Staff Member</th>
                                <th className="px-6 py-4">Role</th>
                                <th className="px-6 py-4">Account Status</th>
                                <th className="px-6 py-4">Registered By</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {filteredStaff.length > 0 ? (
                                filteredStaff.map((member) => (
                                    <tr key={member._id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="font-semibold text-gray-900">{member.name}</div>
                                            <div className="text-xs text-gray-500">{member.email}</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                                                member.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                                            }`}>
                                                {member.role}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            {member.mustChangePassword ? (
                                                <span className="flex items-center gap-1.5 text-orange-600 text-xs font-bold italic">
                                                    <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse"></span>
                                                    Pending Setup
                                                </span>
                                            ) : (
                                                <span className="flex items-center gap-1.5 text-green-600 text-xs font-bold">
                                                    <span className="h-2 w-2 rounded-full bg-green-500"></span>
                                                    Active
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500">
                                            {member.registeredBy?.name || 'System'}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button 
                                                onClick={() => handleDelete(member._id, member.name)}
                                                className="text-red-500 hover:text-red-700 text-sm font-bold bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-md transition-all"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="px-6 py-10 text-center text-gray-400">
                                        {loading ? 'Loading staff database...' : 'No team members found.'}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
};

export default StaffManagement;




// import { useEffect, useState } from 'react';
// import API from '../services/api';
// import Navbar from '../components/Navbar';

// const StaffManagement = () => {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchUsers = async () => {
//       try {
//         const { data } = await API.get('/auth/users');
//         // Ensure data is an array before setting state
//         setUsers(Array.isArray(data) ? data : []);
//       } catch (err) {
//         console.error("Failed to fetch users", err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchUsers();
//   }, []);

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Navbar />
//       <main className="max-w-7xl mx-auto py-10 px-4">
//         <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
//           <div className="px-8 py-6 bg-white border-b border-gray-100">
//             <h2 className="text-2xl font-bold text-gray-800">System Users & Audit Log</h2>
//             <p className="text-gray-500 text-sm">Track who registered each staff member</p>
//           </div>

//           <div className="overflow-x-auto">
//             <table className="w-full text-left">
//               <thead>
//                 <tr className="bg-gray-50 text-gray-400 text-xs uppercase tracking-wider">
//                   <th className="px-8 py-4 font-semibold">Staff Member</th>
//                   <th className="px-8 py-4 font-semibold">Role</th>
//                   <th className="px-8 py-4 font-semibold">Registered By</th>
//                   <th className="px-8 py-4 font-semibold">Join Date</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-gray-100">
//                 {users.length > 0 ? (
//                   users.map((u) => (
//                     <tr key={u._id} className="hover:bg-blue-50/30 transition">
//                       <td className="px-8 py-5">
//                         <div className="font-bold text-gray-900">{u.name}</div>
//                         <div className="text-sm text-gray-500">{u.email}</div>
//                       </td>
//                       <td className="px-8 py-5">
//                         <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
//                           u.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-green-100 text-green-700'
//                         }`}>
//                           {u.role}
//                         </span>
//                       </td>
//                       <td className="px-8 py-5 text-gray-600">
//                         {u.registeredBy ? (
//                           <div>
//                             <span className="font-semibold text-blue-600">{u.registeredBy.name}</span>
//                             <div className="text-[10px] text-gray-400">Admin ID: {u.registeredBy._id}</div>
//                           </div>
//                         ) : (
//                           <span className="italic text-gray-400">System Account</span>
//                         )}
//                       </td>
//                       <td className="px-8 py-5 text-gray-500 text-sm">
//                         {new Date(u.createdAt).toLocaleDateString()}
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   !loading && (
//                     <tr>
//                       <td colSpan="4" className="text-center py-20 text-gray-400">
//                         No staff members found in the system.
//                       </td>
//                     </tr>
//                   )
//                 )}
//               </tbody>
//             </table>
//           </div>
//           {loading && <div className="p-20 text-center text-blue-600 font-medium">Fetching secure records...</div>}
//         </div>
//       </main>
//     </div>
//   );
// };

// export default StaffManagement;




// // import { useEffect, useState } from 'react';
// // import API from '../services/api';
// // import Navbar from '../components/Navbar';

// // const StaffManagement = () => {
// //   const [users, setUsers] = useState([]);
// //   const [loading, setLoading] = useState(true);

// //   useEffect(() => {
// //     const fetchUsers = async () => {
// //       try {
// //         const { data } = await API.get('/auth/users');
// //         setUsers(data);
// //       } catch (err) {
// //         console.error("Failed to fetch users", err);
// //       } finally {
// //         setLoading(false);
// //       }
// //     };
// //     fetchUsers();
// //   }, []);

// //   return (
// //     <div className="min-h-screen bg-gray-50">
// //       <Navbar />
// //       <main className="max-w-7xl mx-auto py-10 px-4">
// //         <div className="bg-white shadow-md rounded-xl overflow-hidden">
// //           <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
// //             <h2 className="text-xl font-bold text-gray-800">System Users & Audit Log</h2>
// //           </div>

// //           <table className="w-full text-left border-collapse">
// //             <thead>
// //               <tr className="bg-gray-100 text-gray-600 text-sm uppercase">
// //                 <th className="px-6 py-4 font-semibold">Name</th>
// //                 <th className="px-6 py-4 font-semibold">Email</th>
// //                 <th className="px-6 py-4 font-semibold">Role</th>
// //                 <th className="px-6 py-4 font-semibold">Registered By (Admin)</th>
// //                 <th className="px-6 py-4 font-semibold">Date Created</th>
// //               </tr>
// //             </thead>
// //             <tbody className="divide-y divide-gray-200">
// //               {users.map((u) => (
// //                 <tr key={u._id} className="hover:bg-gray-50 transition">
// //                   <td className="px-6 py-4 text-gray-900 font-medium">{u.name}</td>
// //                   <td className="px-6 py-4 text-gray-600">{u.email}</td>
// //                   <td className="px-6 py-4">
// //                     <span className={`px-2 py-1 rounded-full text-xs font-bold uppercase ${
// //                       u.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-green-100 text-green-700'
// //                     }`}>
// //                       {u.role}
// //                     </span>
// //                   </td>
// //                   <td className="px-6 py-4 text-gray-600">
// //                     {u.registeredBy ? (
// //                       <div className="flex flex-col">
// //                         <span className="font-semibold text-blue-600">{u.registeredBy.name}</span>
// //                         <span className="text-[10px] text-gray-400">ID: {u.registeredBy._id}</span>
// //                       </div>
// //                     ) : (
// //                       <span className="italic text-gray-400 text-sm font-light">System (Master Admin)</span>
// //                     )}
// //                   </td>
// //                   <td className="px-6 py-4 text-gray-500 text-sm">
// //                     {new Date(u.createdAt).toLocaleDateString()}
// //                   </td>
// //                 </tr>
// //               ))}
// //             </tbody>
// //           </table>
// //           {loading && <div className="p-10 text-center text-gray-500">Loading staff list...</div>}
// //         </div>
// //       </main>
// //     </div>
// //   );
// // };

// // export default StaffManagement;