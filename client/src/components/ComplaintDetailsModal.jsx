import { useState, useEffect } from 'react';
import API from '../services/api';

const ComplaintDetailsModal = ({ isOpen, onClose, complaint, onUpdate }) => {
    const [staffList, setStaffList] = useState([]);
    const [selectedStaff, setSelectedStaff] = useState('');
    const [status, setStatus] = useState('');

    useEffect(() => {
        if (complaint) {
            setStatus(complaint.status);
            // If admin, fetch staff list for assignment
            fetchStaff();
        }
    }, [complaint]);

    const fetchStaff = async () => {
        try {
            const { data } = await API.get('/auth/users');
            // Filter to show only staff members, not other admins
            setStaffList(data.filter(u => u.role === 'staff'));
        } catch (err) {
            console.error("Failed to fetch staff", err);
        }
    };

    const handleAssign = async () => {
        try {
            // Calls PUT /api/complaints/:id/assign
            await API.put(`/complaints/${complaint._id}/assign`, { staffId: selectedStaff });
            onUpdate();
            onClose();
        } catch (err) {
            alert(err.response?.data?.message || "Assignment failed");
        }
    };

    const handleStatusUpdate = async (newStatus) => {
        try {
            // Calls PUT /api/complaints/:id/status
            await API.put(`/complaints/${complaint._id}/status`, { status: newStatus });
            onUpdate();
            onClose();
        } catch (err) {
            alert(err.response?.data?.message || "Status update failed");
        }
    };

    if (!isOpen || !complaint) return null;

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden">
                <div className="bg-gray-100 px-6 py-4 flex justify-between items-center border-b">
                    <h2 className="text-lg font-bold text-gray-800">Complaint Details</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-black text-2xl">&times;</button>
                </div>

                <div className="p-6 space-y-6">
                    {/* Complaint Info */}
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <p className="text-gray-500 font-bold uppercase text-xs">Customer</p>
                            <p className="font-medium">{complaint.customerName} ({complaint.customerEmail})</p>
                        </div>
                        <div>
                            <p className="text-gray-500 font-bold uppercase text-xs">Category</p>
                            <p className="font-medium">{complaint.category}</p>
                        </div>
                    </div>

                    <div>
                        <p className="text-gray-500 font-bold uppercase text-xs">Subject</p>
                        <p className="text-lg font-semibold">{complaint.subject}</p>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-lg border">
                        <p className="text-gray-500 font-bold uppercase text-xs mb-2">Description</p>
                        <p className="text-gray-700 whitespace-pre-wrap">{complaint.description}</p>
                    </div>

                    {/* Admin Assignment Section */}
                    {staffList.length > 0 && (
                        <div className="pt-4 border-t">
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Assign to Staff Member</label>
                            <div className="flex gap-2">
                                <select 
                                    className="flex-1 border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                                    value={selectedStaff}
                                    onChange={(e) => setSelectedStaff(e.target.value)}
                                >
                                    <option value="">Select Staff...</option>
                                    {staffList.map(s => (
                                        <option key={s._id} value={s._id}>{s.name}</option>
                                    ))}
                                </select>
                                <button 
                                    onClick={handleAssign}
                                    disabled={!selectedStaff}
                                    className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold disabled:bg-gray-300"
                                >
                                    Assign
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Status Update Section */}
                    <div className="pt-4 border-t flex items-center justify-between">
                        <div>
                            <p className="text-xs font-bold text-gray-500 uppercase">Current Status</p>
                            <span className="inline-block mt-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-bold text-sm">
                                {complaint.status}
                            </span>
                        </div>
                        
                        <div className="flex gap-2">
                            {complaint.status !== 'Resolved' && (
                                <button 
                                    onClick={() => handleStatusUpdate('Resolved')}
                                    className="bg-green-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-green-700 transition"
                                >
                                    Mark as Resolved
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ComplaintDetailsModal;