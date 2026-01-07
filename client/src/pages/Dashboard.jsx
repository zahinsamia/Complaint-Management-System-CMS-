import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import Navbar from '../components/Navbar';
import CreateComplaintModal from '../components/CreateComplaintModal';
import ComplaintDetailsModal from '../components/ComplaintDetailsModal';

const Dashboard = () => {
    const { user } = useAuth();
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedComplaint, setSelectedComplaint] = useState(null);

    // --- LOGIC: SEARCH & FILTER STATES ---
    const [searchTerm, setSearchTerm] = useState('');
    const [filterPriority, setFilterPriority] = useState('All'); // NEW: Priority filter state

    const fetchComplaints = async () => {
        try {
            const { data } = await API.get('/complaints');
            setComplaints(data);
        } catch (err) {
            console.error("Error fetching complaints", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchComplaints();
    }, []);

    // --- LOGIC: CALCULATE STATISTICS ---
    const stats = {
        total: complaints.length,
        open: complaints.filter(c => c.status === 'Open').length,
        progress: complaints.filter(c => c.status === 'In Progress').length,
        resolved: complaints.filter(c => c.status === 'Resolved').length,
    };

    // --- LOGIC: MULTI-FILTER (SEARCH + PRIORITY) ---
    const filteredComplaints = complaints.filter(c => {
        const matchesSearch = 
            c.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            c.subject.toLowerCase().includes(searchTerm.toLowerCase());
        
        const matchesPriority = filterPriority === 'All' || c.priority === filterPriority;

        return matchesSearch && matchesPriority;
    });

    const getStatusStyle = (status) => {
        switch (status) {
            case 'Open': return 'bg-blue-100 text-blue-700';
            case 'In Progress': return 'bg-yellow-100 text-yellow-700';
            case 'Resolved': return 'bg-green-100 text-green-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">

                {/* STATISTICS CARDS */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                        <p className="text-sm font-medium text-gray-500 uppercase">Total Tickets</p>
                        <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-blue-200 shadow-sm border-l-4 border-l-blue-500">
                        <p className="text-sm font-medium text-blue-600 uppercase">Open</p>
                        <p className="text-2xl font-bold text-gray-900">{stats.open}</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-yellow-200 shadow-sm border-l-4 border-l-yellow-500">
                        <p className="text-sm font-medium text-yellow-600 uppercase">In Progress</p>
                        <p className="text-2xl font-bold text-gray-900">{stats.progress}</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-green-200 shadow-sm border-l-4 border-l-green-500">
                        <p className="text-sm font-medium text-green-600 uppercase">Resolved</p>
                        <p className="text-2xl font-bold text-gray-900">{stats.resolved}</p>
                    </div>
                </div>

                {/* HEADER WITH SEARCH AND FILTER */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            {user?.role === 'admin' ? 'All System Complaints' : 'My Assigned Complaints'}
                        </h1>
                        <p className="text-sm text-gray-500 mt-1">Manage and track customer issues.</p>
                    </div>

                    <div className="flex flex-col sm:flex-row w-full md:w-auto gap-3">
                        {/* Search Input */}
                        <input 
                            type="text" 
                            placeholder="Search name or subject..."
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none w-full md:w-64"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />

                        {/* Priority Filter Dropdown */}
                        <select 
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white cursor-pointer"
                            value={filterPriority}
                            onChange={(e) => setFilterPriority(e.target.value)}
                        >
                            <option value="All">All Priorities</option>
                            <option value="High">High Priority</option>
                            <option value="Medium">Medium Priority</option>
                            <option value="Low">Low Priority</option>
                        </select>
                        
                        {user?.role === 'admin' && (
                            <button
                                onClick={() => setIsModalOpen(true)}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-semibold shadow-md transition-all flex items-center gap-2 whitespace-nowrap"
                            >
                                <span>+</span> Log New
                            </button>
                        )}
                    </div>
                </div>

                <div className="bg-white shadow-sm rounded-xl border border-gray-200 overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200 text-left">
                        <thead className="bg-gray-50 text-gray-500 text-xs uppercase font-bold tracking-wider">
                            <tr>
                                <th className="px-6 py-4">Subject</th>
                                <th className="px-6 py-4">Customer</th>
                                <th className="px-6 py-4">Category</th>
                                <th className="px-6 py-4">Priority</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {filteredComplaints.length > 0 ? (
                                filteredComplaints.map((c) => (
                                    <tr key={c._id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="font-semibold text-gray-900">{c.subject}</div>
                                            <div className="text-xs text-gray-400 truncate max-w-[200px]">{c.description}</div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-600">{c.customerName}</td>
                                        <td className="px-6 py-4">
                                            <span className="text-xs font-medium px-2 py-1 bg-gray-100 rounded text-gray-600">{c.category}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`text-xs font-bold ${c.priority === 'High' ? 'text-red-600' : 'text-gray-600'}`}>
                                                {c.priority}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded-full text-xs font-bold ${getStatusStyle(c.status)}`}>
                                                {c.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button 
                                                onClick={() => setSelectedComplaint(c)}
                                                className="text-blue-600 hover:text-blue-800 text-sm font-bold"
                                            >
                                                View Details
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="px-6 py-10 text-center text-gray-400 italic">
                                        {loading ? 'Loading complaints...' : 'No results matching your filters.'}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <CreateComplaintModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onComplaintCreated={fetchComplaints}
                />

                <ComplaintDetailsModal
                    isOpen={!!selectedComplaint}
                    complaint={selectedComplaint}
                    onClose={() => setSelectedComplaint(null)}
                    onUpdate={fetchComplaints}
                />
            </main>
        </div>
    );
};

export default Dashboard;

