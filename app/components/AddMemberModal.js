'use client'

import { useState } from 'react'

export function AddMemberModal({ isOpen, onClose, onAddMember }) {
  const [formData, setFormData] = useState({
    name: '',
    relation: '',
    dob: '',
    location: ''
  })

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name || !formData.relation) {
      alert('Please fill in at least name and relation.')
      return
    }

    onAddMember(formData)
    setFormData({ name: '', relation: '', dob: '', location: '' })
    onClose()
  }

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={handleBackdropClick}>
      <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl max-w-md w-full shadow-2xl border border-white/20">
        <div className="p-6">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-white mb-2">Add New Family Member</h2>
            <p className="text-white/80">Enter the details of your new family member.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-white mb-2">Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter full name"
                className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
                required
              />
            </div>

            <div>
              <label className="block text-white mb-2">Relation *</label>
              <select
                name="relation"
                value={formData.relation}
                onChange={handleInputChange}
                className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white/50"
                required
              >
                <option value="" className="bg-gray-800">Select relation</option>
                <option value="Father" className="bg-gray-800">Father</option>
                <option value="Mother" className="bg-gray-800">Mother</option>
                <option value="Son" className="bg-gray-800">Son</option>
                <option value="Daughter" className="bg-gray-800">Daughter</option>
                <option value="Brother" className="bg-gray-800">Brother</option>
                <option value="Sister" className="bg-gray-800">Sister</option>
                <option value="Grandfather" className="bg-gray-800">Grandfather</option>
                <option value="Grandmother" className="bg-gray-800">Grandmother</option>
                <option value="Uncle" className="bg-gray-800">Uncle</option>
                <option value="Aunt" className="bg-gray-800">Aunt</option>
                <option value="Cousin" className="bg-gray-800">Cousin</option>
                <option value="Other" className="bg-gray-800">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-white mb-2">Date of Birth</label>
              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleInputChange}
                className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white/50"
              />
            </div>

            <div>
              <label className="block text-white mb-2">Location</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                placeholder="City, State/Country"
                className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-gray-500/20 hover:bg-gray-500/40 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 bg-white text-purple-600 hover:bg-white/90 font-semibold py-2 px-4 rounded-lg transition-all duration-300 hover:shadow-lg"
              >
                Add Member
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}