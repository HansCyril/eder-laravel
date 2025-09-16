import React, { useState } from 'react';
import ReactDOM from 'react-dom';

function Example() {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [data, setData] = useState([]);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [editingId, setEditingId] = useState(null);

    // Clear notification after 3 seconds
    const showMessage = (msg) => {
        setMessage(msg);
        setTimeout(() => setMessage(''), 3000);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        try {
            const method = editingId ? 'PUT' : 'POST';
            const url = editingId ? `/api/update-data/${editingId}` : '/api/save-data';

            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content'),
                },
                body: JSON.stringify({ firstName, lastName }),
            });

            if (response.ok) {
                showMessage('✅ Data saved successfully!');
                setFirstName('');
                setLastName('');
                setEditingId(null);
                handleFetchData(); // Refresh data list after submit
            } else {
                showMessage('❌ Failed to save data.');
            }
        } catch (error) {
            console.error('Error:', error);
            showMessage('❌ An error occurred.');
        }
    };

    const handleFetchData = async () => {
        setLoading(true);
        setMessage('');
        try {
            const response = await fetch('/fetch-data');
            if (response.ok) {
                const result = await response.json();
                setData(result);
                showMessage('✅ Data fetched successfully!');
            } else {
                showMessage('❌ Failed to fetch data.');
            }
        } catch (error) {
            console.error('Error:', error);
            showMessage('❌ An error occurred while fetching data.');
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (item) => {
        setFirstName(item.first_name);
        setLastName(item.last_name);
        setEditingId(item.id);
        showMessage(`✏️ Editing record ID ${item.id}`);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this record?')) return;

        try {
            const response = await fetch(`/api/delete-data/${id}`, {
                method: 'DELETE',
                headers: {
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content'),
                },
            });

            if (response.ok) {
                showMessage('✅ Data deleted successfully!');
                handleFetchData(); // Refresh data list after delete
            } else {
                showMessage('❌ Failed to delete data.');
            }
        } catch (error) {
            console.error('Error:', error);
            showMessage('❌ An error occurred while deleting data.');
        }
    };

    return (
        <div className="card shadow p-4">
            <h2 className="text-center mb-4">{editingId ? 'Edit Your Data' : 'Submit Your Personal Data!'}</h2>

            {message && (
                <div
                    className={`alert ${message.includes('✅') || message.includes('✏️') ? 'alert-success' : 'alert-danger'}`}
                    role="alert"
                >
                    {message}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="firstName" className="form-label">First Name</label>
                    <input
                        type="text"
                        id="firstName"
                        className="form-control"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        required
                        placeholder="Enter your first name"
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="lastName" className="form-label">Last Name</label>
                    <input
                        type="text"
                        id="lastName"
                        className="form-control"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        required
                        placeholder="Enter your last name"
                    />
                </div>
                <button type="submit" className="btn btn-success w-100">
                    {editingId ? 'Update' : 'Submit'}
                </button>
            </form>

            <button onClick={handleFetchData} className="btn btn-primary w-100 mt-3">
                {loading ? 'Loading...' : 'View Data'}
            </button>

            {data.length > 0 ? (
                <div className="table-responsive mt-4">
                    <table className="table table-bordered table-striped">
                        <thead className="table-success">
                            <tr>
                                <th>ID</th>
                                <th>First Name</th>
                                <th>Last Name</th>
                                <th>Created At</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((item) => (
                                <tr key={item.id}>
                                    <td>{item.id}</td>
                                    <td>{item.first_name}</td>
                                    <td>{item.last_name}</td>
                                    <td>{new Date(item.created_at).toLocaleString()}</td>
                                    <td>
                                        <button
                                            className="btn btn-sm btn-primary me-2"
                                            onClick={() => handleEdit(item)}
                                        >
                                            Edit
                                        </button>
                                        <button
                                            className="btn btn-sm btn-danger"
                                            onClick={() => handleDelete(item.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="mt-3 text-muted text-center">
                    {loading ? '' : 'No data available. Click "View Data" to load records.'}
                </div>
            )}
        </div>
    );
}

export default Example;

if (document.getElementById('example')) {
    ReactDOM.render(<Example />, document.getElementById('example'));
}
