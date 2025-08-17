import React, { useState, useEffect } from "react";
import { FaUserPlus, FaSyncAlt, FaTimes, FaCheck, FaEllipsisV } from "react-icons/fa";

function getInitials(name) {
  const nameParts = name.split(" ");
  const firstNameInitial = nameParts[0] ? nameParts[0][0] : "";
  const lastNameInitial = nameParts[1] ? nameParts[1][0] : "";
  return (firstNameInitial + lastNameInitial).toUpperCase();
}

export default function AddStaff() {
  const [staff, setStaff] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [showDialog, setShowDialog] = useState(false);
  const [newStaff, setNewStaff] = useState({staff_id: "", name: "", email: "", role: "", location: "", phone: "", password: "" });
  const [menuOpen, setMenuOpen] = useState(null);
  const [dialog, setDialog] = useState({ type: null, staff: null });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchStaff();
  }, []);

  const fetchStaff = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/v1/auth/staffs');
      const data = await response.json();
      if (response.ok) {
        setStaff(data.data || []);
      } else {
        alert(data.message || 'Failed to fetch staff');
      }
    } catch (err) {
      alert('Network error', err);
    }
    setLoading(false);
  };

  const handleAddStaff = async () => {
    const { name, email, role, password } = newStaff;

    if (!name || !email || !role || (!password && dialog.type !== 'edit')) {
      return alert('Name, Email, Role, and Password are required');
    }
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const url = dialog.type === 'edit'
        ? `http://localhost:5000/api/v1/auth/staff/update/${dialog.staff._id}`
        : 'http://localhost:5000/api/v1/auth/create-staff';

      const method = dialog.type === 'edit' ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(newStaff)
      });

      const data = await response.json();
      if (response.ok) {
        setShowDialog(false);
        setNewStaff({ staff_id:"", name: "", email: "", role: "", location: "", phone: "", password: "" });
        setDialog({ type: null, staff: null });
        fetchStaff();
      } else {
        alert(data.message || 'Failed to save staff');
      }
    } catch (err) {
      alert('Network error',err);
    }
    setLoading(false);
  };

  const handleReset = () => {
    setSearch("");
    setRoleFilter("");
  };
  const uniqueRoles = Array.from(new Set(staff.map(s => s.role)));
  const filteredStaff = staff.filter(
    s =>
      (s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.email.toLowerCase().includes(search.toLowerCase()) ||
        s.role.toLowerCase().includes(search.toLowerCase())) &&
      (roleFilter ? s.role === roleFilter : true)
  );

  return (
    <div className="p-8 min-h-[80vh] rounded-xl shadow-lg">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <h1 className="text-2xl font-bold text-blue-800">Add Staff</h1>
        <button
          className="flex items-center gap-2 px-5 py-2 rounded-lg transition-all duration-200 cursor-pointer"
          style={{ background: "#00A2C1", color: "#fff", fontWeight: 600, boxShadow: "0 2px 8px rgba(0,162,193,0.10)" }}
          onMouseOver={e => e.currentTarget.style.background = "#008ca6"}
          onMouseOut={e => e.currentTarget.style.background = "#00A2C1"}
          onClick={() => {
            setShowDialog(true);
            setDialog({ type: 'add', staff: null });
          }}
        >
          <FaUserPlus /> Add Staff
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-3 mb-4">
        <input
          type="text"
          placeholder="Search Staff"
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="px-4 py-2 rounded-lg border border-blue-200 flex-1 focus:ring-2 focus:ring-cyan-400 transition-all duration-200"
        />
        <select
          value={roleFilter}
          onChange={e => setRoleFilter(e.target.value)}
          className="px-4 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-cyan-400 transition-all duration-200"
        >
          <option value="">Role</option>
          {uniqueRoles.map(role => (
            <option key={role} value={role}>{role}</option>
          ))}
        </select>
        <button
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-white font-semibold shadow transition-all duration-200 cursor-pointer"
          style={{ background: "#00A2C1" }}
          onMouseOver={e => e.currentTarget.style.background = "#008ca6"}
          onMouseOut={e => e.currentTarget.style.background = "#00A2C1"}
          onClick={handleReset}
        >
          <FaSyncAlt /> Reset
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredStaff.map(s => (
          <div key={s._id} className="bg-white rounded-lg shadow relative p-4 border border-gray-200">
            <div className="absolute top-2 right-2">
              <div className="relative">
                <FaEllipsisV
                  onClick={() => setMenuOpen(menuOpen === s._id ? null : s._id)}
                  className="text-gray-600 cursor-pointer"
                />
                {menuOpen === s._id && (
                  <div className="absolute right-0 mt-2 w-28 bg-white border rounded-lg shadow z-10">
                    <button
                      onClick={() => {
                        setDialog({ type: 'edit', staff: s });
                        setNewStaff(s);
                        setShowDialog(true);
                        setMenuOpen(null);
                      }}
                      className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                    >Edit</button>
                    <button
                      onClick={async () => {
                        if (window.confirm(`Delete ${s.name}?`)) {
                          const token = localStorage.getItem('token');
                          const res = await fetch(`http://localhost:5000/api/v1/auth/staff/delete/${s._id}`, {
                            method: 'DELETE',
                            headers: { Authorization: `Bearer ${token}` }
                          });
                          if (res.ok) fetchStaff();
                          else alert('Failed to delete staff');
                        }
                        setMenuOpen(null);
                      }}
                      className="block w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"
                    >Delete</button>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col items-center mt-4">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-cyan-600 text-white text-xl font-bold">
                {getInitials(s.name)}
              </div>
              <div className="text-lg font-semibold text-blue-800">{s.name}</div>
              <div className="text-sm text-gray-600">{s.role}</div>
              <div className="text-sm text-gray-600">{s.location}</div>
              <div className="text-sm text-gray-600">{s.phone}</div>
              <div className="text-sm text-gray-600">{s.email}</div>
            </div>
          </div>
        ))}
      </div>

      {showDialog && (
        <div className="fixed inset-0 flex items-center justify-center z-50" style={{ background: "rgba(0,0,0,0.3)" }}>
          <div className="bg-white rounded-2xl shadow-2xl p-10 w-[600px] max-w-[95vw] border-2" style={{ borderColor: "#00A2C1" }}>
            <h2 className="text-2xl font-bold mb-6 text-center text-cyan-600">
              {dialog.type === 'edit' ? 'Edit Staff' : 'Add Staff'}
            </h2>
      
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <input
                type="text"
                placeholder="Staff ID"
                value={newStaff.staff_id}
                onChange={e => setNewStaff({ ...newStaff, staff_id: e.target.value })}
                className="px-4 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-cyan-400"
              />
              <input
                type="text"
                placeholder="Name"
                value={newStaff.name}
                onChange={e => setNewStaff({ ...newStaff, name: e.target.value })}
                className="px-4 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-cyan-400"
              />
              <input
                type="email"
                placeholder="Email"
                value={newStaff.email}
                onChange={e => setNewStaff({ ...newStaff, email: e.target.value })}
                className="px-4 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-cyan-400"
              />
              <select
                value={newStaff.role}
                onChange={e => setNewStaff({ ...newStaff, role: e.target.value })}
                className="px-4 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-cyan-400"
              >
                <option value="">Select Role</option>
                <option value="admin">Admin</option>
                <option value="staff">Staff</option>
              </select>
              <input
                type="text"
                placeholder="Location"
                value={newStaff.location}
                onChange={e => setNewStaff({ ...newStaff, location: e.target.value })}
                className="px-4 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-cyan-400"
              />
              <input
                type="text"
                placeholder="Phone"
                value={newStaff.phone}
                onChange={e => setNewStaff({ ...newStaff, phone: e.target.value })}
                className="px-4 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-cyan-400"
              />
              {dialog.type !== 'edit' && (
                <input
                  type="password"
                  placeholder="Password"
                  value={newStaff.password}
                  onChange={e => setNewStaff({ ...newStaff, password: e.target.value })}
                  className="px-4 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-cyan-400"
                />
              )}
            </div>
      
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => setShowDialog(false)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-200 text-gray-700 font-semibold w-1/2 justify-center"
              >
                <FaTimes /> Cancel
              </button>
              <button
                onClick={handleAddStaff}
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-white font-bold w-1/2 justify-center"
                style={{ background: "#00A2C1" }}
              >
                <FaCheck /> {loading ? 'Saving...' : dialog.type === 'edit' ? 'Update' : 'Add'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
