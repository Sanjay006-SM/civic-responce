import { useState, useEffect } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { uploadToCloudinary } from '../cloudinary';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const SubmitComplaint = () => {
    const { currentUser, isAdmin } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: 'Road'
    });
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const categories = ['Road', 'Garbage', 'Water', 'Electricity'];

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Validate file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                setError('Image size must be less than 5MB');
                return;
            }

            // Validate file type
            if (!file.type.startsWith('image/')) {
                setError('Please select a valid image file');
                return;
            }

            setImageFile(file);
            setError('');

            // Create preview using URL.createObjectURL
            const previewUrl = URL.createObjectURL(file);
            setImagePreview(previewUrl);
        }
    };

    const removeImage = () => {
        if (imagePreview) {
            URL.revokeObjectURL(imagePreview); // Clean up memory
        }
        setImageFile(null);
        setImagePreview(null);
    };

    const uploadImage = async () => {
        if (!imageFile) return null;

        try {
            // Upload to Cloudinary
            const imageUrl = await uploadToCloudinary(imageFile);
            return imageUrl;
        } catch (err) {
            console.error('Error uploading image:', err);
            throw new Error('Failed to upload image. Please try again.');
        }
    };

    useEffect(() => {
        if (isAdmin()) {
            navigate('/admin');
        }
    }, [isAdmin, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // Upload image first if exists
            let imageUrl = null;
            if (imageFile) {
                imageUrl = await uploadImage();
            }

            // Create Firestore document
            const complaintData = {
                userId: currentUser.uid,
                userEmail: currentUser.email,
                title: formData.title,
                description: formData.description,
                category: formData.category,
                status: 'Pending',
                timestamp: serverTimestamp()
            };

            // Add imageUrl only if it exists
            if (imageUrl) {
                complaintData.imageUrl = imageUrl;
            }

            await addDoc(collection(db, 'complaints'), complaintData);

            setSuccess(true);
            setFormData({ title: '', description: '', category: 'Road' });
            setImageFile(null);
            setImagePreview(null);

            // Redirect to dashboard after 2 seconds
            setTimeout(() => {
                navigate('/dashboard');
            }, 2000);
        } catch (err) {
            setError('Failed to submit complaint. Please try again.');
            console.error('Error submitting complaint:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Navbar />
            <div className="container">
                <div className="form-container">
                    <h1>Submit a Complaint</h1>
                    <p className="subtitle">Your report helps improve our community. Share what matters to you.</p>

                    {success && (
                        <div className="success-message">
                            Complaint submitted successfully! Redirecting to dashboard...
                        </div>
                    )}

                    {error && <div className="error-message">{error}</div>}

                    <form onSubmit={handleSubmit} className="complaint-form">
                        <div className="form-group">
                            <label htmlFor="title">Complaint Title *</label>
                            <input
                                type="text"
                                id="title"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                required
                                placeholder="e.g., Pothole on Main Street"
                                maxLength="100"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="category">Category *</label>
                            <select
                                id="category"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                required
                            >
                                {categories.map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="description">Description *</label>
                            <textarea
                                id="description"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                required
                                placeholder="Provide detailed information about the issue..."
                                rows="6"
                                maxLength="500"
                            />
                            <small>{formData.description.length}/500 characters</small>
                        </div>

                        <div className="form-group">
                            <label htmlFor="image">Upload Image (Optional)</label>
                            <div className="image-upload-container">
                                <input
                                    type="file"
                                    id="image"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="image-input"
                                />
                                <label htmlFor="image" className="image-upload-label">
                                    Choose Image
                                </label>
                                <small className="image-help-text">Max size: 5MB (JPG, PNG, GIF)</small>
                            </div>

                            {imagePreview && (
                                <div className="image-preview-container">
                                    <img src={imagePreview} alt="Preview" className="image-preview" />
                                    <button
                                        type="button"
                                        onClick={removeImage}
                                        className="remove-image-btn"
                                        aria-label="Remove image"
                                    >
                                        ×
                                    </button>
                                </div>
                            )}
                        </div>

                        <div className="form-actions">
                            <button
                                type="button"
                                onClick={() => navigate('/dashboard')}
                                className="btn-secondary"
                                disabled={loading}
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="btn-primary"
                                disabled={loading}
                            >
                                {loading ? 'Submitting...' : 'Submit Complaint'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
};

export default SubmitComplaint;
