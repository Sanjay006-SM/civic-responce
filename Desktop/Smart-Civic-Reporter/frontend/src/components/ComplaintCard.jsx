import { useState } from 'react';

const ComplaintCard = ({ complaint, isAdmin = false, onStatusUpdate }) => {
    const [showImageModal, setShowImageModal] = useState(false);

    const getStatusColor = (status) => {
        return status === 'Resolved' ? 'status-resolved' : 'status-pending';
    };

    const getCategoryColor = (category) => {
        const colors = {
            'Road': '#3b82f6',
            'Garbage': '#10b981',
            'Water': '#06b6d4',
            'Electricity': '#f59e0b'
        };
        return colors[category] || '#64748b';
    };

    const formatDate = (timestamp) => {
        if (!timestamp) return 'N/A';
        const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    return (
        <>
            <div className="complaint-card">
                <div className="card-header">
                    <div className="category-badge" style={{ borderLeft: `3px solid ${getCategoryColor(complaint.category)}` }}>
                        <span>{complaint.category}</span>
                    </div>
                    <span className={`status-badge ${getStatusColor(complaint.status)}`}>
                        {complaint.status}
                    </span>
                </div>

                <h3 className="complaint-title">{complaint.title}</h3>
                <p className="complaint-description">{complaint.description}</p>

                {complaint.imageUrl && (
                    <div className="complaint-image-container">
                        <img
                            src={complaint.imageUrl}
                            alt="Complaint"
                            className="complaint-image-thumbnail"
                            onClick={() => setShowImageModal(true)}
                        />
                    </div>
                )}

                <div className="card-footer">
                    <span className="complaint-date">{formatDate(complaint.timestamp)}</span>
                    {isAdmin && complaint.userEmail && (
                        <span className="complaint-user">{complaint.userEmail}</span>
                    )}
                </div>

                {isAdmin && onStatusUpdate && (
                    <div className="admin-actions">
                        <select
                            value={complaint.status}
                            onChange={(e) => onStatusUpdate(complaint.id, e.target.value)}
                            className="status-select"
                        >
                            <option value="Pending">Pending</option>
                            <option value="Resolved">Resolved</option>
                        </select>
                    </div>
                )}
            </div>

            {showImageModal && complaint.imageUrl && (
                <div className="image-modal" onClick={() => setShowImageModal(false)}>
                    <div className="image-modal-content" onClick={(e) => e.stopPropagation()}>
                        <button
                            className="image-modal-close"
                            onClick={() => setShowImageModal(false)}
                            aria-label="Close modal"
                        >
                            ×
                        </button>
                        <img src={complaint.imageUrl} alt="Complaint full size" />
                    </div>
                </div>
            )}
        </>
    );
};

export default ComplaintCard;
