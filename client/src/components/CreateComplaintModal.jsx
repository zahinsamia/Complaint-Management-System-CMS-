import { useState } from 'react';
import API from '../services/api';

const CreateComplaintModal = ({ isOpen, onClose, onComplaintCreated }) => {
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '', // Added this missing field
    subject: '',
    category: 'Support', // Fixed to match your model enum
    priority: 'Medium',
    description: ''
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Sends the POST request to /api/complaints
      const { data } = await API.post('/complaints', formData);
      onComplaintCreated(data); 
      onClose(); 
      // Reset form
      setFormData({ 
        customerName: '', customerEmail: '', subject: '', 
        category: 'Support', priority: 'Medium', description: '' 
      });
    } catch (err) {
      alert('Error: ' + (err.response?.data?.message || 'Failed to create complaint'));
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
        <div className="bg-blue-600 px-6 py-4 flex justify-between items-center">
          <h2 className="text-xl font-bold text-white">Log New Complaint</h2>
          <button onClick={onClose} className="text-white hover:text-gray-200 text-2xl">&times;</button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase">Customer Name</label>
              <input 
                required
                className="mt-1 block w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.customerName}
                onChange={(e) => setFormData({...formData, customerName: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase">Customer Email</label>
              <input 
                type="email"
                required
                className="mt-1 block w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.customerEmail}
                onChange={(e) => setFormData({...formData, customerEmail: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase">Subject</label>
            <input 
              required
              className="mt-1 block w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.subject}
              onChange={(e) => setFormData({...formData, subject: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase">Category</label>
              <select 
                className="mt-1 block w-full border border-gray-300 rounded-lg px-3 py-2"
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
              >
                <option value="Billing">Billing</option>
                <option value="Delivery">Delivery</option>
                <option value="Product">Product</option>
                <option value="Support">Support</option>
                <option value="Account">Account</option>
                <option value="Refund">Refund</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase">Priority</label>
              <select 
                className="mt-1 block w-full border border-gray-300 rounded-lg px-3 py-2"
                value={formData.priority}
                onChange={(e) => setFormData({...formData, priority: e.target.value})}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase">Description</label>
            <textarea
              required
              className="mt-1 block w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
              rows="3"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg font-bold text-white transition ${
              loading ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700 shadow-lg'
            }`}
          >
            {loading ? 'Creating...' : 'Create Complaint'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateComplaintModal;



// import { useState } from 'react';
// import API from '../services/api';

// const CreateComplaintModal = ({ isOpen, onClose, onComplaintCreated }) => {
//   const [formData, setFormData] = useState({
//     customerName: '',
//     subject: '',
//     category: 'Billing',
//     priority: 'Low',
//     description: ''
//   });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       // Send the POST request to your backend
//       const { data } = await API.post('/complaints', formData);
//       onComplaintCreated(data); // Update the dashboard list immediately
//       onClose(); // Close the modal
//       setFormData({ customerName: '', subject: '', category: 'Billing', priority: 'Low', description: '' }); // Reset
//     } catch (err) {
//       alert('Error creating complaint: ' + err.response?.data?.message);
//     }
//   };

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
//       <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6">
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-xl font-bold text-gray-900">New Complaint</h2>
//           <button onClick={onClose} className="text-gray-400 hover:text-gray-600">✕</button>
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700">Customer Name</label>
//             <input
//               type="text"
//               required
//               className="mt-1 block w-full border rounded-md px-3 py-2 outline-blue-500"
//               value={formData.customerName}
//               onChange={(e) => setFormData({...formData, customerName: e.target.value})}
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700">Subject</label>
//             <input
//               type="text"
//               required
//               className="mt-1 block w-full border rounded-md px-3 py-2 outline-blue-500"
//               value={formData.subject}
//               onChange={(e) => setFormData({...formData, subject: e.target.value})}
//             />
//           </div>

//           <div className="grid grid-cols-2 gap-4">
//             <div>
//               <label className="block text-sm font-medium text-gray-700">Category</label>
//               <select 
//                 className="mt-1 block w-full border rounded-md px-3 py-2"
//                 value={formData.category}
//                 onChange={(e) => setFormData({...formData, category: e.target.value})}
//               >
//                 <option>Billing</option>
//                 <option>Technical</option>
//                 <option>Delivery</option>
//                 <option>Refund</option>
//               </select>
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700">Priority</label>
//               <select 
//                 className="mt-1 block w-full border rounded-md px-3 py-2"
//                 value={formData.priority}
//                 onChange={(e) => setFormData({...formData, priority: e.target.value})}
//               >
//                 <option>Low</option>
//                 <option>Medium</option>
//                 <option>High</option>
//               </select>
//             </div>
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700">Description</label>
//             <textarea
//               className="mt-1 block w-full border rounded-md px-3 py-2 outline-blue-500"
//               rows="3"
//               value={formData.description}
//               onChange={(e) => setFormData({...formData, description: e.target.value})}
//             ></textarea>
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-700 transition"
//           >
//             Create Complaint
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default CreateComplaintModal;