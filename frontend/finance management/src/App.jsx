import { useState } from 'react';

function App() {

  const [user, setUser] = useState({
    name: '',
    email: '',
    password: '',
    role: 'viewer'
  });

  const [record, setRecord] = useState({
    amount: '',
    type: 'expense',
    category: '',
    note: '',
    userId: ''
  });

  // handle input change
  const handleUserChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleRecordChange = (e) => {
    setRecord({ ...record, [e.target.name]: e.target.value });
  };

  // create user
  const createUser = async () => {
    const res = await fetch('http://localhost:5000/api/users/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user)
    });

    const data = await res.json();
    alert(data.message);
  };

  // add record
  const addRecord = async () => {
    const res = await fetch('http://localhost:5000/api/records/add', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'role': 'admin' // IMPORTANT
      },
      body: JSON.stringify(record)
    });

    const data = await res.json();
    alert(data.message);
  };

  const [summary, setSummary] = useState(null);

const getSummary = async () => {
  const res = await fetch('http://localhost:5000/api/records/summary');
  const data = await res.json();
  setSummary(data);
};

  return (
    <div style={{ padding: '20px' }}>
      
      <h2>Create User</h2>

      <input name="name" placeholder="Name" onChange={handleUserChange} /><br /><br />
      <input name="email" placeholder="Email" onChange={handleUserChange} /><br /><br />
      <input name="password" placeholder="Password" onChange={handleUserChange} /><br /><br />

      <select name="role" onChange={handleUserChange}>
        <option value="viewer">Viewer</option>
        <option value="analyst">Analyst</option>
        <option value="admin">Admin</option>
      </select><br /><br />

      <button onClick={createUser}>Create User</button>

      <hr />

      <h2>Add Record</h2>

      <input name="amount" placeholder="Amount" onChange={handleRecordChange} /><br /><br />

      <select name="type" onChange={handleRecordChange}>
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select><br /><br />

      <input name="category" placeholder="Category" onChange={handleRecordChange} /><br /><br />
      <input name="note" placeholder="Note" onChange={handleRecordChange} /><br /><br />
      <input name="userId" placeholder="User ID" onChange={handleRecordChange} /><br /><br />

      <button onClick={addRecord}>Add Record</button>
            <hr />

      <h2>Dashboard Summary</h2>

      <button onClick={getSummary}>Load Summary</button>

      {summary && (
        <div style={{ marginTop: '20px' }}>
          <p>Total Income: {summary.totalIncome}</p>
          <p>Total Expense: {summary.totalExpense}</p>
          <p>Net Balance: {summary.netBalance}</p>
        </div>
      )}

      

    </div>
  );
}

export default App;