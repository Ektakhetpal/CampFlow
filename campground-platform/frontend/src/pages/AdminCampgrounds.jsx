import { useState, useEffect } from 'react';
import AdminSidebar from '../components/AdminSidebar';

function AdminCampgrounds() {
  const [campgrounds, setCampgrounds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    description: '',
    longDescription: '',
    price: '',
    availableSites: '',
    image: '',
    images: '',
    amenities: [],
    activities: [],
    policies: [],
    checkIn: '3:00 PM',
    checkOut: '11:00 AM',
    isFeatured: false,
    isActive: true,
  });

  // ✅ Predefined emoji options for campgrounds
  const emojiOptions = [
    { emoji: '🏔️', label: 'Mountain' },
    { emoji: '🌲', label: 'Forest' },
    { emoji: '🌊', label: 'Lake/Ocean' },
    { emoji: '🌵', label: 'Desert' },
    { emoji: '🏖️', label: 'Beach' },
    { emoji: '🌄', label: 'Sunrise' },
    { emoji: '🏕️', label: 'Campground' },
    { emoji: '⛺', label: 'Tent' },
    { emoji: '🌿', label: 'Nature' },
    { emoji: '🍂', label: 'Fall' },
    { emoji: '❄️', label: 'Winter' },
    { emoji: '🌸', label: 'Spring' },
    { emoji: '☀️', label: 'Sunny' },
    { emoji: '🌙', label: 'Night' },
    { emoji: '🔥', label: 'Campfire' },
    { emoji: '🐻', label: 'Wildlife' },
  ];

  const amenitiesList = [
    'RV Hookups', 'Tent Sites', 'Hiking Trails', 'Fire Pits', 
    'Restrooms', 'Showers', 'Parking', 'Pet Friendly', 
    'WiFi', 'Electricity', 'Water Hookup', 'Dump Station',
    'Kayaking', 'Fishing', 'Beach Access', 'Swimming',
    'Boat Rental', 'Picnic Areas', 'Playground', 'Laundry'
  ];

  const activitiesList = [
    'Hiking', 'Fishing', 'Swimming', 'Kayaking', 'Canoeing',
    'Bird Watching', 'Photography', 'Star Gazing', 'Biking',
    'Horseback Riding', 'Rock Climbing', 'Skiing', 'Snowboarding'
  ];

  useEffect(() => {
    fetchCampgrounds();
  }, []);

  const fetchCampgrounds = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/admin/campgrounds', {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      if (response.ok) {
        const data = await response.json();
        console.log('📋 Campgrounds fetched:', data);
        setCampgrounds(data);
      } else {
        console.error('❌ Failed to fetch campgrounds:', response.status);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.location || !formData.price || !formData.availableSites) {
      alert('Please fill in all required fields (Name, Location, Price, Available Sites)');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('Please login again');
        return;
      }
      
      const url = editing
        ? `http://localhost:5000/api/admin/campgrounds/${editing.id}`
        : 'http://localhost:5000/api/admin/campgrounds';
      
      const payload = {
        name: formData.name,
        location: formData.location,
        description: formData.description || '',
        price: parseFloat(formData.price),
        availableSites: parseInt(formData.availableSites),
        image: formData.image || '🏕️',
        amenities: formData.amenities || [],
        activities: formData.activities || [],
        policies: formData.policies || [],
        checkIn: formData.checkIn || '3:00 PM',
        checkOut: formData.checkOut || '11:00 AM',
        isFeatured: formData.isFeatured || false,
        isActive: formData.isActive !== undefined ? formData.isActive : true,
      };

      console.log('📤 Sending payload:', payload);

      const response = await fetch(url, {
        method: editing ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        await fetchCampgrounds();
        setShowForm(false);
        setEditing(null);
        resetForm();
        alert(editing ? '✅ Campground updated successfully!' : '✅ Campground added successfully!');
      } else {
        alert('❌ Error: ' + (data.message || 'Something went wrong'));
      }
    } catch (error) {
      console.error('Error:', error);
      alert('❌ Network error: ' + error.message);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      location: '',
      description: '',
      longDescription: '',
      price: '',
      availableSites: '',
      image: '',
      images: '',
      amenities: [],
      activities: [],
      policies: [],
      checkIn: '3:00 PM',
      checkOut: '11:00 AM',
      isFeatured: false,
      isActive: true,
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this campground?')) return;
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/admin/campgrounds/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` },
      });
      if (response.ok) {
        await fetchCampgrounds();
        alert('✅ Campground deleted!');
      } else {
        alert('❌ Failed to delete campground');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('❌ Error deleting campground');
    }
  };

  const handleEdit = (campground) => {
    console.log('✏️ Editing campground:', campground);
    setEditing(campground);
    setFormData({
      name: campground.name || '',
      location: campground.location || '',
      description: campground.description || '',
      longDescription: campground.long_description || campground.longDescription || '',
      price: campground.price || '',
      availableSites: campground.available_sites || campground.availableSites || '',
      image: campground.image || '',
      images: campground.images ? campground.images.join(', ') : '',
      amenities: campground.amenities || [],
      activities: campground.activities || [],
      policies: campground.policies || [],
      checkIn: campground.check_in || campground.checkIn || '3:00 PM',
      checkOut: campground.check_out || campground.checkOut || '11:00 AM',
      isFeatured: campground.is_featured || campground.isFeatured || false,
      isActive: campground.is_active !== undefined ? campground.is_active : (campground.isActive !== undefined ? campground.isActive : true),
    });
    setShowForm(true);
  };

  const toggleAmenity = (amenity) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const toggleActivity = (activity) => {
    setFormData(prev => ({
      ...prev,
      activities: prev.activities.includes(activity)
        ? prev.activities.filter(a => a !== activity)
        : [...prev.activities, activity]
    }));
  };

  const filteredCampgrounds = campgrounds.filter(camp =>
    camp.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    camp.location?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex min-h-screen">
        <AdminSidebar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl mb-2">⏳</div>
            <p className="text-gray-500">Loading...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />
      <div className="flex-1 p-6">
        {/* Header */}
        <div className="flex flex-wrap justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Manage Campgrounds</h1>
            <p className="text-gray-500">{campgrounds.length} campgrounds found</p>
          </div>
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="🔍 Search campgrounds..."
              className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-48"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button
              onClick={() => {
                setShowForm(!showForm);
                setEditing(null);
                resetForm();
              }}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              {showForm ? '✕ Close' : '+ Add New'}
            </button>
          </div>
        </div>

        {/* Form */}
        {showForm && (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6 max-h-[600px] overflow-y-auto">
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              {editing ? '✏️ Edit Campground' : '➕ Add New Campground'}
            </h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Basic Info */}
              <input
                type="text"
                placeholder="Name *"
                className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Location *"
                className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                required
              />
              <input
                type="number"
                placeholder="Price per night *"
                className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                required
              />
              <input
                type="number"
                placeholder="Available Sites *"
                className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.availableSites}
                onChange={(e) => setFormData({ ...formData, availableSites: e.target.value })}
                required
              />

              {/* ✅ Image with Emoji Picker */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Image / Emoji</label>
                <div className="flex gap-4">
                  <input
                    type="text"
                    placeholder="Enter emoji or image URL"
                    className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  />
                  <div className="flex items-center gap-1 bg-gray-50 px-3 rounded-lg border border-gray-200">
                    <span className="text-xs text-gray-500 mr-1">Emoji:</span>
                    {emojiOptions.map((item) => (
                      <button
                        key={item.emoji}
                        type="button"
                        onClick={() => setFormData({ ...formData, image: item.emoji })}
                        className={`text-xl p-1 rounded hover:bg-gray-200 transition ${
                          formData.image === item.emoji ? 'bg-blue-100 ring-2 ring-blue-400' : ''
                        }`}
                        title={item.label}
                      >
                        {item.emoji}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-gray-400">💡 Click an emoji above or paste an image URL</span>
                  {formData.image && (
                    <span className="text-2xl ml-2">{formData.image}</span>
                  )}
                </div>
              </div>

              <div className="md:col-span-2">
                <textarea
                  placeholder="Short Description *"
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows="2"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                />
              </div>
              <div className="md:col-span-2">
                <textarea
                  placeholder="Long Description"
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows="3"
                  value={formData.longDescription}
                  onChange={(e) => setFormData({ ...formData, longDescription: e.target.value })}
                />
              </div>

              {/* Check-in/Check-out */}
              <input
                type="text"
                placeholder="Check-in Time (e.g. 3:00 PM)"
                className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.checkIn}
                onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
              />
              <input
                type="text"
                placeholder="Check-out Time (e.g. 11:00 AM)"
                className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.checkOut}
                onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
              />

              {/* Amenities */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Amenities</label>
                <div className="flex flex-wrap gap-2">
                  {amenitiesList.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleAmenity(item)}
                      className={`px-3 py-1.5 text-sm rounded-full border transition ${
                        formData.amenities.includes(item)
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* Activities */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Activities</label>
                <div className="flex flex-wrap gap-2">
                  {activitiesList.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleActivity(item)}
                      className={`px-3 py-1.5 text-sm rounded-full border transition ${
                        formData.activities.includes(item)
                          ? 'bg-green-600 text-white border-green-600'
                          : 'bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* Policies */}
              <div className="md:col-span-2">
                <input
                  type="text"
                  placeholder="Policies (comma separated)"
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.policies}
                  onChange={(e) => setFormData({ ...formData, policies: e.target.value })}
                />
              </div>

              {/* Featured & Active */}
              <div className="md:col-span-2 flex gap-6">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.isFeatured}
                    onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                    className="w-4 h-4 text-blue-600"
                  />
                  <span className="text-sm text-gray-700">Featured Campground</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                    className="w-4 h-4 text-blue-600"
                  />
                  <span className="text-sm text-gray-700">Active</span>
                </label>
              </div>

              <div className="md:col-span-2 flex gap-2">
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  {editing ? '✏️ Update Campground' : '➕ Create Campground'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditing(null);
                    resetForm();
                  }}
                  className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Campgrounds List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-gray-600">Image</th>
                <th className="px-4 py-3 text-left text-gray-600">Name</th>
                <th className="px-4 py-3 text-left text-gray-600">Location</th>
                <th className="px-4 py-3 text-left text-gray-600">Price</th>
                <th className="px-4 py-3 text-left text-gray-600">Sites</th>
                <th className="px-4 py-3 text-left text-gray-600">Status</th>
                <th className="px-4 py-3 text-left text-gray-600">Featured</th>
                <th className="px-4 py-3 text-left text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCampgrounds.map((camp) => (
                <tr key={camp.id} className="border-t border-gray-100 hover:bg-gray-50 transition">
                  {/* ✅ Display emoji as large text */}
                  <td className="px-4 py-3 text-3xl text-center">
                    {camp.image && camp.image.length <= 2 ? camp.image : '🏕️'}
                  </td>
                  <td className="px-4 py-3 font-medium">{camp.name}</td>
                  <td className="px-4 py-3 text-gray-500">{camp.location}</td>
                  <td className="px-4 py-3 font-semibold">${camp.price}</td>
                  <td className="px-4 py-3">{camp.available_sites || camp.availableSites}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      (camp.is_active !== undefined ? camp.is_active : camp.isActive) !== false 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {(camp.is_active !== undefined ? camp.is_active : camp.isActive) !== false 
                        ? 'Active' 
                        : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {(camp.is_featured || camp.isFeatured) && <span className="text-yellow-500">⭐</span>}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleEdit(camp)}
                      className="px-3 py-1 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(camp.id)}
                      className="px-3 py-1 text-sm text-red-600 hover:bg-red-50 rounded-lg transition ml-1"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {filteredCampgrounds.length === 0 && (
                <tr>
                  <td colSpan="8" className="px-4 py-8 text-center text-gray-500">
                    No campgrounds found. Click "Add New" to create one.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminCampgrounds;