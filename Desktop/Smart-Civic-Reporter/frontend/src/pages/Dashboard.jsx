import { useState, useEffect } from 'react';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import ComplaintCard from '../components/ComplaintCard';
import { Link, useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const { currentUser, isAdmin } = useAuth();
    const navigate = useNavigate();
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!currentUser) return;

        // Redirect if admin
        if (isAdmin()) {
            navigate('/admin');
            return;
        }

        console.log("Setting up real-time listener for user:", currentUser.uid);

        const q = query(
            collection(db, 'complaints'),
            where('userId', '==', currentUser.uid),
            orderBy('timestamp', 'desc')
        );

        const unsubscribe = onSnapshot(q, (querySnapshot) => {
            const complaintsData = querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setComplaints(complaintsData);
            setLoading(false);
            setError(null);
        }, (err) => {
            console.error('Error in real-time listener:', err);
            setError(err.message || 'Failed to fetch complaints');
            setLoading(false);
        });

        return () => unsubscribe();
    }, [currentUser]);

    return (
        <>
            <Navbar />
            <div className="container">
                <div className="dashboard-header">
                    <div>
                        <h1>Welcome back!</h1>
                        <p className="user-info">Logged in as: <strong>{currentUser?.email}</strong></p>
                    </div>
                    <div className="dashboard-actions">
                        <Link to="/submit-complaint" className="btn-primary">
                            Submit New Complaint
                        </Link>
                    </div>
                </div>

                <div className="dashboard-content">
                    <h2>Your Complaints</h2>

                    {loading ? (
                        <div className="loading">Loading your complaints...</div>
                    ) : complaints.length === 0 ? (
                        <div className="empty-state">
                            <p>You haven't submitted any complaints yet.</p>
                            <p style={{ marginTop: '0.5rem', color: 'var(--text-tertiary)' }}>Start making a difference in your community today.</p>
                            <Link to="/submit-complaint" className="btn-secondary" style={{ marginTop: '1.5rem' }}>
                                Submit Your First Complaint
                            </Link>
                        </div>
                    ) : (
                        <div className="complaints-grid">
                            {complaints.map(complaint => (
                                <ComplaintCard key={complaint.id} complaint={complaint} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default Dashboard;
