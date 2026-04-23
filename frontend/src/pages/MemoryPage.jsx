import { useEffect, useState } from 'react'
import { getMemory, saveMemory } from '../services/api'

const initialState = {
  profile: {
    name: '',
    role: '',
    experience: '',
  },
  preferences: '',
  projects: [
    {
      name: '',
      description: '',
      stack: '',
    },
  ],
}

function MemoryPage() {
  const [form, setForm] = useState(initialState)
  const [status, setStatus] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    async function loadMemory() {
      try {
        const memory = await getMemory()
        setForm({
          profile: {
            name: memory.profile?.name || '',
            role: memory.profile?.role || '',
            experience: memory.profile?.experience || '',
          },
          preferences: (memory.preferences || []).join(', '),
          projects:
            memory.projects?.length > 0
              ? memory.projects.map((project) => ({
                  name: project.name || '',
                  description: project.description || '',
                  stack: (project.stack || []).join(', '),
                }))
              : [{ name: '', description: '', stack: '' }],
        })
      } catch (error) {
        setStatus('Unable to load memory. You can still create a new profile.')
      }
    }

    loadMemory()
  }, [])

  const updateProfile = (field, value) => {
    setForm((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        [field]: value,
      },
    }))
  }

  const updateProject = (index, field, value) => {
    setForm((prev) => {
      const projects = [...prev.projects]
      projects[index] = { ...projects[index], [field]: value }
      return { ...prev, projects }
    })
  }

  const addProject = () => {
    setForm((prev) => ({
      ...prev,
      projects: [...prev.projects, { name: '', description: '', stack: '' }],
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus('')
    setIsSaving(true)

    try {
      const payload = {
        profile: form.profile,
        preferences: form.preferences
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean),
        projects: form.projects
          .map((project) => ({
            name: project.name.trim(),
            description: project.description.trim(),
            stack: project.stack
              .split(',')
              .map((item) => item.trim())
              .filter(Boolean),
          }))
          .filter((project) => project.name || project.description || project.stack.length > 0),
      }

      await saveMemory(payload)
      setStatus('Memory saved successfully.')
    } catch (error) {
      setStatus(error.response?.data?.error || 'Failed to save memory.')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <section className="rounded-2xl border border-amber-100 bg-white/80 p-4 shadow-glow backdrop-blur-sm sm:p-6">
      <h2 className="font-display text-xl font-semibold">Memory Management</h2>
      <p className="mt-1 text-sm text-slate-600">Update your profile, preferences, and projects used by retrieval.</p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm">
            Name
            <input
              value={form.profile.name}
              onChange={(event) => updateProfile('name', event.target.value)}
              className="rounded-xl border border-slate-300 px-3 py-2 outline-none ring-orange-200 focus:ring-2"
            />
          </label>
          <label className="grid gap-2 text-sm">
            Role
            <input
              value={form.profile.role}
              onChange={(event) => updateProfile('role', event.target.value)}
              className="rounded-xl border border-slate-300 px-3 py-2 outline-none ring-orange-200 focus:ring-2"
            />
          </label>
        </div>

        <label className="grid gap-2 text-sm">
          Experience
          <textarea
            value={form.profile.experience}
            onChange={(event) => updateProfile('experience', event.target.value)}
            rows={3}
            className="rounded-xl border border-slate-300 px-3 py-2 outline-none ring-orange-200 focus:ring-2"
          />
        </label>

        <label className="grid gap-2 text-sm">
          Preferences (comma separated)
          <input
            value={form.preferences}
            onChange={(event) => setForm((prev) => ({ ...prev, preferences: event.target.value }))}
            placeholder="clean architecture, practical AI, TypeScript"
            className="rounded-xl border border-slate-300 px-3 py-2 outline-none ring-orange-200 focus:ring-2"
          />
        </label>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg">Projects</h3>
            <button
              type="button"
              onClick={addProject}
              className="rounded-lg border border-slate-300 px-3 py-1 text-sm hover:bg-slate-100"
            >
              + Add project
            </button>
          </div>

          {form.projects.map((project, index) => (
            <div key={index} className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:grid-cols-3">
              <input
                value={project.name}
                onChange={(event) => updateProject(index, 'name', event.target.value)}
                placeholder="Project name"
                className="rounded-lg border border-slate-300 px-3 py-2 outline-none ring-orange-200 focus:ring-2"
              />
              <input
                value={project.description}
                onChange={(event) => updateProject(index, 'description', event.target.value)}
                placeholder="What it does"
                className="rounded-lg border border-slate-300 px-3 py-2 outline-none ring-orange-200 focus:ring-2"
              />
              <input
                value={project.stack}
                onChange={(event) => updateProject(index, 'stack', event.target.value)}
                placeholder="Stack: React, Node"
                className="rounded-lg border border-slate-300 px-3 py-2 outline-none ring-orange-200 focus:ring-2"
              />
            </div>
          ))}
        </div>

        <button
          type="submit"
          disabled={isSaving}
          className="rounded-xl bg-slate-900 px-5 py-3 font-medium text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSaving ? 'Saving...' : 'Save Memory'}
        </button>

        {status && <p className="text-sm text-slate-600">{status}</p>}
      </form>
    </section>
  )
}

export default MemoryPage
