import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { PlusCircle, Utensils, Trash2, Edit2, CheckCircle, XCircle } from 'lucide-react';

interface MenuItem {
  id?: number;
  name: string;
  description: string;
  price: number;
  image: string;
}

export default function App() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');

  // Editing state track karne ke liye
  const [editingId, setEditingId] = useState<number | null>(null);

  const API_URL = 'http://localhost:3000/menu';

  // 1. READ ALL (Fetch Data)
  const fetchMenu = async () => {
    try {
      const response = await axios.get(API_URL);
      setMenuItems(response.data);
    } catch (error) {
      console.error("Error fetching database menu:", error);
    }
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  // 2. CREATE & 3. UPDATE (Submit Handler)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price) return alert("Name aur Price zaroori hain!");

    const itemData = {
      name,
      description,
      price: parseFloat(price),
      image: image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c'
    };

    try {
      if (editingId !== null) {
        // UPDATE: Agar editing mode on hai to PATCH request jayegi
        await axios.patch(`${API_URL}/${editingId}`, itemData);
        setEditingId(null);
      } else {
        // CREATE: Naya item add karne ke liye POST request
        await axios.post(API_URL, itemData);
      }

      // Reset Form fields
      setName('');
      setDescription('');
      setPrice('');
      setImage('');
      
      fetchMenu(); // Refresh List
    } catch (error) {
      console.error("Operation failed:", error);
    }
  };

  // Edit Mode On Karne ka Function
  const handleEditClick = (item: MenuItem) => {
    if (!item.id) return;
    setEditingId(item.id);
    setName(item.name);
    setDescription(item.description);
    setPrice(item.price.toString());
    setImage(item.image);
  };

  // Edit Mode Cancel Karne ka Function
  const cancelEdit = () => {
    setEditingId(null);
    setName('');
    setDescription('');
    setPrice('');
    setImage('');
  };

  // 4. DELETE (Remove Item)
  const handleDelete = async (id: number) => {
    if (!window.confirm("Kya aap is item ko delete karna chahte hain?")) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchMenu(); // Refresh live items list
    } catch (error) {
      console.error("Error deleting item:", error);
    }
  };

  return (
    <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <div className="header" style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1><Utensils style={{ marginRight: '10px' }} /> Restaurant Dashboard</h1>
        <p>Complete Database integrated Menu Management (CRUD)</p>
      </div>

      <div className="main-layout" style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '30px' }}>
        
        {/* LEFT SIDE: Dynamic Form (Add ya Edit dono kaam karega) */}
        <div className="card" style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', height: 'fit-content' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', marginTop: 0, color: editingId ? '#d97706' : '#2563eb' }}>
            {editingId ? <Edit2 style={{ marginRight: '8px' }} /> : <PlusCircle style={{ marginRight: '8px' }} />}
            {editingId ? 'Update Dish Details' : 'Add New Dish'}
          </h3>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group" style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Dish Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }} />
            </div>
            <div className="form-group" style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Description</label>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }} />
            </div>
            <div className="form-group" style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Price (Rs.)</label>
              <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }} />
            </div>
            <div className="form-group" style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Image URL</label>
              <input type="text" value={image} onChange={(e) => setImage(e.target.value)} style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }} />
            </div>
            
            <button type="submit" className="btn" style={{ background: editingId ? '#d97706' : '#2563eb', color: 'white', width: '100%', padding: '10px', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px' }}>
              {editingId ? 'Save Changes' : 'Add to Menu'}
            </button>

            {editingId && (
              <button type="button" onClick={cancelEdit} style={{ background: '#ef4444', color: 'white', width: '100%', padding: '10px', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px', marginTop: '10px' }}>
                Cancel Edit
              </button>
            )}
          </form>
        </div>

        {/* RIGHT SIDE: Live Items Cards with Edit & Delete Actions */}
        <div>
          <h3 style={{ marginTop: 0 }}>Live Restaurant Menu</h3>
          {menuItems.length === 0 ? (
            <p style={{ color: '#6b7280' }}>Database khali hai. Item add karein!</p>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
              {menuItems.map((item) => (
                <div key={item.id} style={{ background: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', border: '1px solid #e5e7eb', display: 'flex', flexDirection: 'column', justifyContent: 'between' }}>
                  <img src={item.image} alt={item.name} style={{ width: '100%', height: '160px', objectFit: 'cover' }} />
                  <div style={{ padding: '15px', flexGrow: 1 }}>
                    <h4 style={{ margin: '0 0 5px 0', fontSize: '18px' }}>{item.name}</h4>
                    <p style={{ fontSize: '14px', color: '#6b7280', margin: '0 0 10px 0' }}>{item.description}</p>
                    <div style={{ color: '#2563eb', fontWeight: 'bold', fontSize: '18px' }}>Rs. {item.price}</div>
                  </div>
                  
                  {/* ACTION BUTTONS: Edit aur Delete Actions */}
                  <div style={{ display: 'flex', borderTop: '1px solid #e5e7eb', background: '#f9fafb' }}>
                    <button onClick={() => handleEditClick(item)} style={{ flex: 1, padding: '10px', background: 'none', border: 'none', borderRight: '1px solid #e5e7eb', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#d97706', gap: '5px' }}>
                      <Edit2 size={16} /> Edit
                    </button>
                    <button onClick={() => item.id && handleDelete(item.id)} style={{ flex: 1, padding: '10px', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ef4444', gap: '5px' }}>
                      <Trash2 size={16} /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}