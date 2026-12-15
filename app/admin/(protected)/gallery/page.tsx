'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import { AdminPageHeader, fieldStyle } from '../components/AdminCard'
import { Trash2, Plus, Upload } from 'lucide-react'
import { gallery as seedGallery, galleryCats } from '@/content/seed'
import type { GalleryItem } from '@/content/seed'

interface GalleryItemWithUrl extends GalleryItem {
  url?: string
}

export default function GalleryPage() {
  const [items, setItems] = useState<GalleryItemWithUrl[]>(seedGallery)
  const [uploading, setUploading] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)
  const [saveError, setSaveError] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)
  const uploadTargetRef = useRef<string | null>(null)

  useEffect(() => {
    fetch('/api/admin/gallery', { cache: 'no-store' })
      .then(r => r.json())
      .then((data: GalleryItemWithUrl[]) => { if (Array.isArray(data) && data.length) setItems(data) })
      .catch(() => {})
  }, [])

  const uploadFile = useCallback(async (id: string, file: File) => {
    setUploading(id)
    try {
      const form = new FormData()
      form.append('file', file)
      const res = await fetch('/api/admin/upload', { method: 'POST', body: form })
      const data = await res.json()
      if (data.url) {
        setItems(arr => arr.map(x => x.id === id ? { ...x, url: data.url } : x))
      } else {
        alert(data.error ?? 'Upload failed')
      }
    } catch {
      alert('Upload failed — check your connection and try again.')
    } finally {
      setUploading(null)
    }
  }, [])

  function handleFileInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file && uploadTargetRef.current) uploadFile(uploadTargetRef.current, file)
    e.target.value = ''
  }

  function triggerUpload(id: string) {
    uploadTargetRef.current = id
    fileInputRef.current?.click()
  }

  function handleDrop(id: string, e: React.DragEvent) {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file) uploadFile(id, file)
  }

  async function saveChanges() {
    setSaveError('')
    try {
      const res = await fetch('/api/admin/gallery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(items),
      })
      if (!res.ok) {
        const text = await res.text().catch(() => '')
        let msg = ''
        try { msg = JSON.parse(text).error ?? '' } catch { msg = text.slice(0, 200) }
        setSaveError(`Failed to save (HTTP ${res.status}): ${msg || '(no details)'}`)
        return
      }
      setSaved(true)
      setTimeout(() => setSaved(false), 2500)
    } catch {
      setSaveError('Failed to save — check your connection.')
    }
  }

  return (
    <>
      <AdminPageHeader title="Gallery" desc="Click or drag a photo onto any tile to upload it. Photos are stored on Cloudflare R2." />

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        style={{ display: 'none' }}
        onChange={handleFileInputChange}
      />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <span style={{ color: '#6B6A65', fontSize: 13 }}>
          {items.length} photo{items.length !== 1 ? 's' : ''} · Max 8 MB per image (JPEG, PNG, WebP)
        </span>
        <button
          onClick={() => setItems(arr => [{ id: `g-new-${Date.now()}`, cat: 'Property', caption: '' }, ...arr])}
          style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '9px 14px', border: 'none', borderRadius: 10, background: '#263D35', color: '#F8F6F1', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}
        >
          <Plus size={14} /> Add slot
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: 14 }}>
        {items.map((g, i) => {
          const isUploading = uploading === g.id
          return (
            <div key={g.id} style={{ background: '#FFFFFF', border: '1px solid #E4E1DA', borderRadius: 14, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div
                onClick={() => !isUploading && triggerUpload(g.id)}
                onDragOver={e => e.preventDefault()}
                onDrop={e => handleDrop(g.id, e)}
                role="button"
                tabIndex={0}
                onKeyDown={e => e.key === 'Enter' && triggerUpload(g.id)}
                aria-label={g.url ? `Replace photo: ${g.caption || g.id}` : `Upload photo: ${g.caption || g.id}`}
                style={{
                  height: 160,
                  position: 'relative',
                  background: g.url ? '#000' : '#E8DDCC',
                  cursor: isUploading ? 'wait' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'column',
                  gap: 8,
                  outline: 'none',
                  overflow: 'hidden',
                }}
              >
                {g.url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={g.url}
                    alt={g.caption || g.id}
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: isUploading ? 0.4 : 1, transition: 'opacity .2s' }}
                  />
                ) : null}

                <div style={{
                  position: 'absolute', inset: 0,
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6,
                  transition: 'background .2s',
                }}
                  className="tile-overlay"
                >
                  {isUploading ? (
                    <span style={{ fontSize: 12, color: g.url ? '#fff' : '#7A6236', fontWeight: 700 }}>Uploading…</span>
                  ) : !g.url ? (
                    <>
                      <Upload size={22} style={{ color: '#7A6236' }} />
                      <span style={{ fontSize: 12, color: '#7A6236', fontWeight: 700 }}>Click or drop to upload</span>
                    </>
                  ) : null}
                </div>

                {g.url && !isUploading && (
                  <div style={{
                    position: 'absolute', bottom: 8, right: 8,
                    padding: '4px 10px', borderRadius: 8,
                    background: 'rgba(0,0,0,0.6)', color: '#fff',
                    fontSize: 11, fontWeight: 700,
                    display: 'flex', alignItems: 'center', gap: 4,
                  }}>
                    <Upload size={11} /> Replace
                  </div>
                )}
              </div>

              <div style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <input
                  value={g.caption}
                  onChange={e => setItems(arr => arr.map((x, j) => j === i ? { ...x, caption: e.target.value } : x))}
                  aria-label="Caption"
                  placeholder="Caption"
                  style={fieldStyle}
                />
                <div style={{ display: 'flex', gap: 8 }}>
                  <select
                    value={g.cat}
                    onChange={e => setItems(arr => arr.map((x, j) => j === i ? { ...x, cat: e.target.value } : x))}
                    aria-label="Category"
                    style={{ ...fieldStyle, flex: 1 }}
                  >
                    {galleryCats.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <button
                    onClick={() => setItems(arr => arr.filter((_, j) => j !== i))}
                    aria-label="Remove photo"
                    style={{ width: 36, height: 36, flexShrink: 0, border: '1px solid #EAD9D4', borderRadius: 8, background: '#FFFFFF', color: '#A3412F', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <style>{`
        [role="button"]:hover .tile-overlay { background: rgba(0,0,0,0.18) !important; }
      `}</style>

      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        {saveError && <span style={{ fontSize: 13, color: '#A3412F' }}>{saveError}</span>}
        {saved && <span style={{ fontSize: 13, color: '#5E6F58' }}>✓ Gallery saved.</span>}
        <button
          onClick={saveChanges}
          style={{ padding: '11px 22px', border: 'none', borderRadius: 10, background: '#263D35', color: '#F8F6F1', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}
        >
          Save changes
        </button>
      </div>
    </>
  )
}
