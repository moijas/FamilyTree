'use client'

import { useMemo, useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { AddMemberModal } from '../components/AddMemberModal.js'

const activityData = [
  { id: 1, text: 'Added new family member: Mia Johnson', time: '10 minutes ago' },
  { id: 2, text: 'Uploaded ancestry document for Emma Johnson', time: '1 hour ago' },
  { id: 3, text: 'Updated relationship path for Noah Johnson', time: 'Yesterday' },
  { id: 4, text: 'Completed profile for Olivia Smith', time: '2 days ago' }
]

export default function DashboardPage() {
  const router = useRouter()
  const [search, setSearch] = useState('')
  const [showAddModal, setShowAddModal] = useState(false)
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Handle search with debouncing
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchMembers(search)
    }, 300) // 300ms debounce

    return () => clearTimeout(timer)
  }, [search])

  const fetchMembers = async (searchQuery = '') => {
    try {
      setLoading(true)
      const url = searchQuery
        ? `/api/family-members?search=${encodeURIComponent(searchQuery)}`
        : '/api/family-members'

      const response = await fetch(url)
      const data = await response.json()

      if (data.success) {
        setMembers(data.data)
        setError(null)
      } else {
        setError(data.error || 'Failed to fetch members')
      }
    } catch (err) {
      setError('Failed to connect to database')
      console.error('Error fetching members:', err)
    } finally {
      setLoading(false)
    }
  }

  const filteredMembers = useMemo(() => {
    // Since we're now doing server-side search, just return all members
    // The search is handled by the API
    return members
  }, [members])

  const handleLogout = () => {
    // TODO: destroy session / token
    router.push('/')
  }

  const handleCreateMember = () => {
    setShowAddModal(true)
  }

  const handleAddMember = async (newMember) => {
    try {
      const response = await fetch('/api/family-members', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newMember),
      })

      const data = await response.json()

      if (data.success) {
        // Refresh the members list
        await fetchMembers()
      } else {
        alert('Failed to add member: ' + data.error)
      }
    } catch (err) {
      alert('Failed to add member: ' + err.message)
      console.error('Error adding member:', err)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-fuchsia-700 p-6 text-white">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Family Tree Dashboard</h1>
            <p className="mt-3 text-lg text-white/80">A modern home for your family history, connections, and memories.</p>
          </div>
          <div className="flex gap-3 items-center">
            <button onClick={handleCreateMember} className="rounded-xl bg-white/15 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/30">Add New Member</button>
            <button className="rounded-xl bg-white/15 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/30">Import GEDCOM</button>
            <button onClick={handleLogout} className="rounded-xl bg-rose-500/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-500/40">Logout</button>
          </div>
        </header>

        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <article className="rounded-2xl border border-white/20 bg-white/10 p-6 shadow-xl backdrop-blur">
            <h2 className="text-xl font-semibold mb-2">Total Family Members</h2>
            <p className="text-5xl font-bold text-cyan-200">{members.length}</p>
            <p className="mt-2 text-white/70">Last Synced 3m ago</p>
          </article>
          <article className="rounded-2xl border border-white/20 bg-white/10 p-6 shadow-xl backdrop-blur">
            <h2 className="text-xl font-semibold mb-2">Family Branches</h2>
            <p className="text-5xl font-bold text-emerald-200">4</p>
            <p className="mt-2 text-white/70">Grouping by relation types</p>
          </article>
          <article className="rounded-2xl border border-white/20 bg-white/10 p-6 shadow-xl backdrop-blur">
            <h2 className="text-xl font-semibold mb-2">Recent Stories</h2>
            <p className="text-5xl font-bold text-violet-200">{activityData.length}</p>
            <p className="mt-2 text-white/70">Activities in the last 48 hours</p>
          </article>
        </section>

        <div className="mt-8 grid gap-6 xl:grid-cols-2">
          <section className="rounded-2xl border border-white/20 bg-white/10 p-6 shadow-xl backdrop-blur">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold">Family Members</h3>
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search members or location"
                className="w-64 rounded-lg border border-white/20 bg-black/20 px-3 py-2 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-cyan-300"
              />
            </div>

            <div className="grid gap-3">
              {loading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto"></div>
                  <p className="mt-2 text-white/70">Loading family members...</p>
                </div>
              ) : error ? (
                <div className="text-center py-8">
                  <p className="text-red-300 mb-4">{error}</p>
                  <button
                    onClick={() => fetchMembers(search)}
                    className="px-4 py-2 bg-white/20 rounded-lg hover:bg-white/30 transition"
                  >
                    Try Again
                  </button>
                </div>
              ) : filteredMembers.length === 0 ? (
                <p className="text-white/80">No members match your search.</p>
              ) : (
                filteredMembers.map((member) => (
                  <div key={member._id} className="flex items-center justify-between rounded-xl border border-white/20 bg-white/10 p-3 hover:bg-white/20 transition">
                    <div>
                      <h4 className="font-semibold">{member.name}</h4>
                      <p className="text-sm text-white/70">{member.relation} • {member.location || 'No location'}</p>
                    </div>
                    <span className="rounded-full bg-cyan-300/20 px-3 py-1 text-xs font-semibold text-cyan-100">
                      {member.dob ? new Date(member.dob).toLocaleDateString() : 'No DOB'}
                    </span>
                  </div>
                ))
              )}
            </div>
          </section>

          <section className="rounded-2xl border border-white/20 bg-white/10 p-6 shadow-xl backdrop-blur">
            <h3 className="text-2xl font-bold mb-4">Activity Feed</h3>
            <ul className="space-y-3">
              {activityData.map((activity) => (
                <li key={activity.id} className="rounded-xl border border-white/15 bg-white/5 p-3">
                  <p className="text-white/90">{activity.text}</p>
                  <p className="mt-1 text-xs text-white/60">{activity.time}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-8 rounded-2xl border border-white/20 bg-white/10 p-6 shadow-xl backdrop-blur">
          <h3 className="text-2xl font-bold mb-4">Family Tree Graph (Placeholder)</h3>
          <div className="h-64 rounded-xl border border-white/20 bg-gradient-to-r from-blue-500/30 to-purple-500/30 flex items-center justify-center text-white/75">
            <span className="text-lg">Interactive tree view can be added here</span>
          </div>
        </section>
      </div>

      <AddMemberModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAddMember={handleAddMember}
      />
    </main>
  )
}
