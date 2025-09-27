import React, { useState } from 'react';
import axios from '../axios'; // Ensure this points to the correct axios instance

const API_BASE = '/billpayments';

const cardStyle = {
  background: 'rgba(255, 255, 255, 0.15)',
  borderRadius: '15px',
  padding: '30px',
  width: '500px',
  color: '#fff',
  backdropFilter: 'blur(12px)',
  boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
  textAlign: 'center',
  margin: '20px',
};

const inputStyle = {
  padding: '10px',
  margin: '10px 0',
  borderRadius: '5px',
  border: '1px solid #ccc',
  width: '100%',
  boxSizing: 'border-box',
};

const buttonStyle = {
  padding: '10px 20px',
  margin: '5px',
  borderRadius: '5px',
  border: 'none',
  backgroundColor: '#007bff',
  color: 'white',
  cursor: 'pointer',
  transition: 'background-color 0.3s',
};

const listStyle = {
  listStyle: 'none',
  padding: '0',
  textAlign: 'left',
};

const listItemStyle = {
  background: 'rgba(255, 255, 255, 0.1)',
  padding: '10px',
  borderRadius: '5px',
  marginBottom: '5px',
};

const errorStyle = {
  color: 'salmon',
  fontWeight: 'bold',
  marginTop: '10px',
};

const successStyle = {
  color: 'lightgreen',
  fontWeight: 'bold',
  marginTop: '10px',
};

const BillPayment = () => {
  // --- State Variables ---
  // State for adding a new bill payment (matches BillPaymentRequestDTO)
  const [newBill, setNewBill] = useState({ 
    customerMobileNumber: '', 
    amount: '', 
    billType: '' 
  });
  
  // State for Read and Delete operations
  const [walletId, setWalletId] = useState('');
  const [mobile, setMobile] = useState('');
  const [billId, setBillId] = useState('');
  const [deleteId, setDeleteId] = useState('');
  
  // State for results
  const [walletBills, setWalletBills] = useState([]);
  const [customerBills, setCustomerBills] = useState([]);
  const [singleBill, setSingleBill] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  // Helper to clear messages
  const clearMessages = () => {
    setError('');
    setSuccess('');
  };

  // --- Service Methods Implementation ---

  // 1. Add Bill Payment
  const handleAddBillPayment = async () => {
    clearMessages();
    if (!newBill.customerMobileNumber || !newBill.billType || !newBill.amount) {
      setError('All fields are required to add a bill payment.');
      return;
    }
    
    const payload = {
      customerMobileNumber: newBill.customerMobileNumber,
      billType: newBill.billType,
      amount: parseFloat(newBill.amount),
    };

    try {
      const response = await axios.post(`${API_BASE}/add`, payload);
      setSuccess(`Bill Payment added successfully! Bill ID: ${response.data.billId}`);
      setNewBill({ customerMobileNumber: '', amount: '', billType: '' });
    } catch (err) {
      console.error('Add Bill Payment Error:', err.response || err);
      const errorMessage = err.response?.data || 'Failed to add bill. Check customer mobile and wallet balance.';
      setError(errorMessage);
    }
  };

  // 2. View All Bills by Wallet ID
  const fetchBillsByWallet = async () => {
    clearMessages();
    if (!walletId) {
      setError('Wallet ID is required.');
      return;
    }

    try {
      const response = await axios.get(`${API_BASE}/wallet/${walletId}`);
      setWalletBills(response.data);
      setSuccess(`Fetched ${response.data.length} bills for Wallet ID ${walletId}.`);
    } catch (err) {
      console.error('Fetch Bills by Wallet Error:', err.response || err);
      const errorMessage = err.response?.data || 'Failed to fetch bills for this wallet.';
      setError(errorMessage);
      setWalletBills([]);
    }
  };
  
  // 3. Get Bills by Customer Mobile
  const fetchBillsByMobile = async () => {
    clearMessages();
    if (!mobile) {
      setError('Customer Mobile Number is required.');
      return;
    }

    try {
      const response = await axios.get(`${API_BASE}/customer/${mobile}`);
      setCustomerBills(response.data);
      setSuccess(`Fetched ${response.data.length} bills for mobile ${mobile}.`);
    } catch (err) {
      console.error('Fetch Bills by Mobile Error:', err.response || err);
      const errorMessage = err.response?.data || 'Failed to fetch bills for this mobile number.';
      setError(errorMessage);
      setCustomerBills([]);
    }
  };
  
  // 4. Get Bill by ID
  const fetchBillById = async () => {
    clearMessages();
    if (!billId) {
      setError('Bill ID is required.');
      return;
    }

    try {
      const response = await axios.get(`${API_BASE}/${billId}`);
      setSingleBill(response.data);
      setSuccess(`Fetched Bill ID ${billId}.`);
    } catch (err) {
      console.error('Fetch Bill by ID Error:', err.response || err);
      const errorMessage = err.response?.data || `Bill with ID ${billId} not found.`;
      setError(errorMessage);
      setSingleBill(null);
    }
  };

  // 5. Delete Bill by ID
  const handleDeleteBill = async () => {
    clearMessages();
    if (!deleteId) {
      setError('Bill ID is required for deletion.');
      return;
    }

    try {
      await axios.delete(`${API_BASE}/${deleteId}`);
      setSuccess(`✅ Bill Payment with ID ${deleteId} deleted successfully.`);
      setDeleteId('');
    } catch (err) {
      console.error('Delete Bill Error:', err.response || err);
      const errorMessage = err.response?.data || `Failed to delete bill with ID ${deleteId}.`;
      setError(errorMessage);
    }
  };


  // --- JSX Rendering ---
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', fontFamily: 'Arial, sans-serif', background: '#333' }}>
      <div style={cardStyle}>
        <h2>💰 Bill Payment</h2>

        {error && <p style={errorStyle}>❌ {error}</p>}
        {success && <p style={successStyle}>{success}</p>}
        
        <hr style={{ borderColor: 'rgba(255,255,255,0.3)' }}/>

        <input
          style={inputStyle}
          type="text"
          placeholder="Customer Mobile Number"
          value={newBill.customerMobileNumber}
          onChange={(e) => setNewBill({ ...newBill, customerMobileNumber: e.target.value })}
        />
        <input
          style={inputStyle}
          type="text"
          placeholder="Bill Type (e.g., Electricity, Internet)"
          value={newBill.billType}
          onChange={(e) => setNewBill({ ...newBill, billType: e.target.value })}
        />
        <input
          style={inputStyle}
          type="number"
          placeholder="Amount"
          value={newBill.amount}
          onChange={(e) => setNewBill({ ...newBill, amount: e.target.value })}
        />
        <button style={buttonStyle} onClick={handleAddBillPayment}>Add Bill Payment</button>

        <hr style={{ borderColor: 'rgba(255,255,255,0.3)' }}/>
        
        {/* --- VIEW ALL BILLS BY WALLET ID --- */}
        <h3>View Bills by Wallet ID</h3>
        <input
          style={inputStyle}
          type="text"
          placeholder="Wallet ID"
          value={walletId}
          onChange={(e) => setWalletId(e.target.value)}
        />
        <button style={buttonStyle} onClick={fetchBillsByWallet}>Fetch Bills</button>

        {walletBills.length > 0 && (
          <ul style={listStyle}>
            {walletBills.map((b) => (
              <li key={b.billId} style={listItemStyle}>
                **Bill ID:** {b.billId} | **Amount:** ₹{b.amount} | **Type:** {b.billType} | **Date:** {new Date(b.paymentDate).toLocaleDateString()}
              </li>
            ))}
          </ul>
        )}
        
        <hr style={{ borderColor: 'rgba(255,255,255,0.3)' }}/>

        {/* --- GET BILLS BY CUSTOMER MOBILE --- */}
        <h3>Get Bills by Customer Mobile</h3>
        <input
          style={inputStyle}
          type="text"
          placeholder="Customer Mobile Number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
        />
        <button style={buttonStyle} onClick={fetchBillsByMobile}>Fetch Bills</button>

        {customerBills.length > 0 && (
          <ul style={listStyle}>
            {customerBills.map((b) => (
              <li key={b.billId} style={listItemStyle}>
                **Bill ID:** {b.billId} | **Amount:** ₹{b.amount} | **Type:** {b.billType} | **Date:** {new Date(b.paymentDate).toLocaleDateString()}
              </li>
            ))}
          </ul>
        )}

        <hr style={{ borderColor: 'rgba(255,255,255,0.3)' }}/>

        {/* --- GET BILL BY ID --- */}
        <h3>Get Bill by ID</h3>
        <input
          style={inputStyle}
          type="text"
          placeholder="Bill ID"
          value={billId}
          onChange={(e) => setBillId(e.target.value)}
        />
        <button style={buttonStyle} onClick={fetchBillById}>Get Bill</button>

        {singleBill && (
          <div style={{...listItemStyle, textAlign: 'left', marginTop: '10px'}}>
            <p><strong>Bill ID:</strong> {singleBill.billId}</p>
            <p><strong>Type:</strong> {singleBill.billType}</p>
            <p><strong>Amount:</strong> ₹{singleBill.amount}</p>
            <p><strong>Payment Date:</strong> {new Date(singleBill.paymentDate).toLocaleDateString()}</p>
          </div>
        )}
        
        <hr style={{ borderColor: 'rgba(255,255,255,0.3)' }}/>

        {/* --- DELETE BILL --- */}
        <h3>Delete Bill</h3>
        <input
          style={inputStyle}
          type="text"
          placeholder="Bill ID to Delete"
          value={deleteId}
          onChange={(e) => setDeleteId(e.target.value)}
        />
        <button style={{ ...buttonStyle, backgroundColor: '#dc3545' }} onClick={handleDeleteBill}>
          Delete Bill
        </button>
      </div>
    </div>
  );
}

export default BillPayment;