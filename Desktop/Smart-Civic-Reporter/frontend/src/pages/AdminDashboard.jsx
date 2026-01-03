import { useState, useEffect } from 'react';
import { collection, doc, updateDoc, orderBy, query, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import ComplaintCard from '../components/ComplaintCard';
import { Navigate } from 'react-router-dom';

const AdminDashboard = () => {
    const { isAdmin } = useAuth();
    const [complaints, setComplaints] = useState([]);
    const [filteredComplaints, setFilteredComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('All');

    useEffect(() => {
        const unsubscribe = fetchAllComplaints();
        return () => {
            if (unsubscribe) unsubscribe();
        };
    }, []);

    useEffect(() => {
        filterComplaints();
    }, [filter, complaints]);

    const fetchAllComplaints = () => {
        try {
            const q = query(collection(db, 'complaints'), orderBy('timestamp', 'desc'));

            // Use onSnapshot for real-time updates
            const unsubscribe = onSnapshot(q, (querySnapshot) => {
                const complaintsData = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));

                setComplaints(complaintsData);
                setFilteredComplaints(complaintsData);
                setLoading(false);
            }, (error) => {
                console.error('Error fetching complaints:', error);
                setLoading(false);
            });

            return unsubscribe;
        } catch (error) {
            console.error('Error setting up listener:', error);
            setLoading(false);
        }
    };

    const filterComplaints = () => {
        if (filter === 'All') {
            setFilteredComplaints(complaints);
        } else {
            setFilteredComplaints(complaints.filter(c => c.status === filter));
        }
    };

    const handleStatusUpdate = async (complaintId, newStatus) => {
        try {
            const complaintRef = doc(db, 'complaints', complaintId);
            await updateDoc(complaintRef, {
                status: newStatus
            });

            // Update local state
            setComplaints(complaints.map(c =>
                c.id === complaintId ? { ...c, status: newStatus } : c
            ));
        } catch (error) {
            console.error('Error updating status:', error);
            alert('Failed to update status');
        }
    };

    // Redirect if not admin
    if (!isAdmin()) {
        return <Navigate to="/dashboard" replace />;
    }

    const stats = {
        total: complaints.length,
        pending: complaints.filter(c => c.status === 'Pending').length,
        resolved: complaints.filter(c => c.status === 'Resolved').length
    };

    return (
        <>
            <Navbar />
            <div className="container">
                <div className="admin-header">
                    <h1>Admin Dashboard</h1>
                    <p className="subtitle">Manage community complaints and track resolution progress</p>
                </div>

                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-value">{stats.total}</div>
                        <div className="stat-label">Total Complaints</div>
                    </div>
                    <div className="stat-card pending">
                        <div className="stat-value">{stats.pending}</div>
                        <div className="stat-label">Pending</div>
                    </div>
                    <div className="stat-card resolved">
                        <div className="stat-value">{stats.resolved}</div>
                        <div className="stat-label">Resolved</div>
                    </div>
                </div>

                <div className="filter-section">
                    <label>Filter by Status:</label>
                    <div className="filter-buttons">
                        {['All', 'Pending', 'Resolved'].map(status => (
                            <button
                                key={status}
                                className={`filter-btn ${filter === status ? 'active' : ''}`}
                                onClick={() => setFilter(status)}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>

                {loading ? (
                    <div className="loading">Loading complaints...</div>
                ) : filteredComplaints.length === 0 ? (
                    <div className="empty-state">
                        <p>No complaints found for this filter.</p>
                    </div>
                ) : (
                    <div className="complaints-grid">
                        {filteredComplaints.map(complaint => (
                            <ComplaintCard
                                key={complaint.id}
                                complaint={complaint}
                                isAdmin={true}
                                onStatusUpdate={handleStatusUpdate}
                            />
                        ))}
                    </div>
                )}
            </div>
        </>
    );
};

export default AdminDashboard;
