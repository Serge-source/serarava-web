'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { Upload } from 'lucide-react'
import { AdminCard, AdminPageHeader, fieldStyle, labelStyle, labelTextStyle } from '../components/AdminCard'
import { pages as seedPages, property as seedProperty, contact as seedContact } from '@/content/seed'

interface SiteImages {
  hero?: string
  welcome?: string
  cta?: string
  cat_studios?: string
  cat_suites?: string
  cat_villa?: string
  cat_studios_bedroom?: string
  cat_studios_bathroom?: string
  cat_studios_living?: string
  cat_studios_outdoor?: string
  cat_suites_bedroom?: string
  cat_suites_bathroom?: string
  cat_suites_living?: string
  cat_suites_outdoor?: string
  cat_villa_bedroom?: string
  cat_villa_bathroom?: string
  cat_villa_living?: string
  cat_villa_outdoor?: string
  explore_eagle?: string
  explore_palm?: string
  explore_arashi?: string
  explore_dining?: string
}

const IMAGE_SLOTS = [
  { key: 'hero' as const, label: 'Hero (full-width banner)', desc: 'Main homepage background — wide landscape works best' },
  { key: 'welcome' as const, label: 'Welcome section photo', desc: 'Garden or pool photo next to the welcome text' },
  { key: 'cta' as const, label: 'Call-to-action background', desc: 'Sunset or beach photo behind the "Book your stay" section' },
]

const CATEGORY_SLOTS = [
  { key: 'cat_studios' as const, label: 'Studio interior', desc: 'Photo shown on the Studios card and category page' },
  { key: 'cat_suites' as const, label: 'Suite living space', desc: 'Photo shown on the Suites card and category page' },
  { key: 'cat_villa' as const, label: 'Private villa exterior', desc: 'Photo shown on the Private Villa card and category page' },
]

const DETAIL_LABELS = [
  { suffix: 'bedroom', label: 'Bedroom' },
  { suffix: 'bathroom', label: 'Bathroom' },
  { suffix: 'living', label: 'Living area' },
  { suffix: 'outdoor', label: 'Outdoor space' },
]

const ACCOMMODATION_SECTIONS = [
  { slug: 'studios', name: 'Serava Studios', mainKey: 'cat_studios' as const, desc: 'Main photo + 4 detail photos shown on the Studios page' },
  { slug: 'suites', name: 'Serava Suites', mainKey: 'cat_suites' as const, desc: 'Main photo + 4 detail photos shown on the Suites page' },
  { slug: 'villa', name: 'Serava Private Villa', mainKey: 'cat_villa' as const, desc: 'Main photo + 4 detail photos shown on the Private Villa page' },
]

const EXPLORE_SLOTS = [
  { key: 'explore_eagle' as const, label: 'Eagle Beach', desc: 'Photo for the Eagle Beach explore card' },
  { key: 'explore_palm' as const, label: 'Palm Beach', desc: 'Photo for the Palm Beach explore card' },
  { key: 'explore_arashi' as const, label: 'Arashi Beach', desc: 'Photo for the Arashi Beach explore card' },
  { key: 'explore_dining' as const, label: 'Restaurants & Dining', desc: 'Photo for the Restaurants & Dining explore card' },
]

function ImageUploadTile({
  label,
  desc,
  value,
  onChange,
}: {
  label: string
  desc: string
  value: string | undefined
  onChange: (url: string) => void
}) {
  const [uploading, setUploading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const upload = useCallback(async (file: File) => {
    setUploading(true)
    try {
      const form = new FormData()
      form.append('file', file)
      const res = await fetch('/api/admin/upload', { method: 'POST', body: form })
      const data = await res.json()
      if (data.url) onChange(data.url)
      else alert(data.error ?? 'Upload failed')
    } catch {
      alert('Upload failed — check your connection and try again.')
    } finally {
      setUploading(false)
    }
  }, [onChange])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <span style={labelTextStyle}>{label}</span>
      <span style={{ fontSize: 12, color: '#6B6A65', marginTop: -4 }}>{desc}</span>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        style={{ display: 'none' }}
        onChange={e => { const f = e.target.files?.[0]; if (f) upload(f); e.target.value = '' }}
      />

      <div
        onClick={() => !uploading && inputRef.current?.click()}
        onDragOver={e => e.preventDefault()}
        onDrop={e => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) upload(f) }}
        role="button"
        tabIndex={0}
        onKeyDown={e => e.key === 'Enter' && inputRef.current?.click()}
        aria-label={value ? `Replace ${label}` : `Upload ${label}`}
        style={{
          position: 'relative',
          height: 140,
          borderRadius: 12,
          overflow: 'hidden',
          background: value ? '#000' : '#E8DDCC',
          border: value ? 'none' : '2px dashed #C5A875',
          cursor: uploading ? 'wait' : 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          gap: 8,
          outline: 'none',
        }}
      >
        {value && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={value}
            alt={label}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: uploading ? 0.4 : 1, transition: 'opacity .2s' }}
          />
        )}
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6,
        }}>
          {uploading ? (
            <span style={{ fontSize: 12, color: value ? '#fff' : '#7A6236', fontWeight: 700, background: 'rgba(0,0,0,0.4)', padding: '4px 10px', borderRadius: 8 }}>Uploading…</span>
          ) : !value ? (
            <>
              <Upload size={20} style={{ color: '#7A6236' }} />
              <span style={{ fontSize: 12, color: '#7A6236', fontWeight: 700 }}>Click or drop to upload</span>
            </>
          ) : (
            <div style={{ position: 'absolute', bottom: 8, right: 8, padding: '4px 10px', borderRadius: 8, background: 'rgba(0,0,0,0.6)', color: '#fff', fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}>
              <Upload size={11} /> Replace
            </div>
          )}
        </div>
      </div>

      {value && (
        <button
          onClick={() => onChange('')}
          style={{ alignSelf: 'flex-start', fontSize: 12, color: '#A3412F', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
        >
          Remove photo
        </button>
      )}
    </div>
  )
}

export default function PageCopyPage() {
  const [prop, setProp] = useState(seedProperty)
  const [home, setHome] = useState(seedPages.home)
  const [about, setAbout] = useState(seedPages.about)
  const [booking, setBooking] = useState(seedPages.booking)
  const [contactData, setContact] = useState(seedContact)
  const [siteImages, setSiteImages] = useState<SiteImages>({})
  const [saved, setSaved] = useState(false)
  const [imagesSaved, setImagesSaved] = useState(false)

  useEffect(() => {
    fetch('/api/admin/site-images', { cache: 'no-store' })
      .then(r => r.json())
      .then((d: SiteImages) => setSiteImages(d))
      .catch(() => {})
  }, [])

  async function saveImages() {
    try {
      const res = await fetch('/api/admin/site-images', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(siteImages),
      })
      if (!res.ok) {
        const text = await res.text().catch(() => '')
        let msg = ''
        try { msg = JSON.parse(text).error ?? '' } catch { msg = text.slice(0, 200) }
        alert(`Failed to save photos (HTTP ${res.status}): ${msg || '(no details — check Railway logs)'}`)
        return
      }
      setImagesSaved(true)
      setTimeout(() => setImagesSaved(false), 2500)
    } catch {
      alert('Failed to save — check your connection.')
    }
  }

  const field = (label: string, value: string, onChange: (v: string) => void, area = false) => (
    <label key={label} style={labelStyle}>
      <span style={labelTextStyle}>{label}</span>
      {area
        ? <textarea rows={3} value={value} onChange={e => onChange(e.target.value)} style={{ ...fieldStyle, resize: 'vertical' }} />
        : <input value={value} onChange={e => onChange(e.target.value)} style={fieldStyle} />
      }
    </label>
  )

  return (
    <>
      <AdminPageHeader title="Page Copy" desc="Text content across all public pages." />

      {/* Homepage photos */}
      <AdminCard title="Homepage photos" desc="Upload real photos to replace the placeholder backgrounds on the homepage.">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,280px),1fr))', gap: '18px 20px' }}>
          {IMAGE_SLOTS.map(slot => (
            <ImageUploadTile
              key={slot.key}
              label={slot.label}
              desc={slot.desc}
              value={siteImages[slot.key]}
              onChange={url => setSiteImages(prev => ({ ...prev, [slot.key]: url }))}
            />
          ))}
        </div>
      </AdminCard>

      {/* Category photos */}
      <AdminCard title="Category photos" desc="One photo per accommodation type — shown on category cards and individual category pages.">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,280px),1fr))', gap: '18px 20px' }}>
          {CATEGORY_SLOTS.map(slot => (
            <ImageUploadTile
              key={slot.key}
              label={slot.label}
              desc={slot.desc}
              value={siteImages[slot.key]}
              onChange={url => setSiteImages(prev => ({ ...prev, [slot.key]: url }))}
            />
          ))}
        </div>
      </AdminCard>

      {/* Accommodation detail photos */}
      {ACCOMMODATION_SECTIONS.map(sec => (
        <AdminCard key={sec.slug} title={sec.name} desc={sec.desc}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,280px),1fr))', gap: '18px 20px' }}>
            <ImageUploadTile
              label="Main photo"
              desc="Large hero image shown at the top of the page"
              value={siteImages[sec.mainKey]}
              onChange={url => setSiteImages(prev => ({ ...prev, [sec.mainKey]: url }))}
            />
            {DETAIL_LABELS.map(d => {
              const key = `cat_${sec.slug}_${d.suffix}` as keyof SiteImages
              return (
                <ImageUploadTile
                  key={key}
                  label={d.label}
                  desc={`${d.label} photo in the detail grid`}
                  value={siteImages[key]}
                  onChange={url => setSiteImages(prev => ({ ...prev, [key]: url }))}
                />
              )
            })}
          </div>
        </AdminCard>
      ))}

      {/* Explore section photos */}
      <AdminCard title="Explore section photos" desc="Photos for the Explore Aruba cards on the homepage and explore page.">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,280px),1fr))', gap: '18px 20px' }}>
          {EXPLORE_SLOTS.map(slot => (
            <ImageUploadTile
              key={slot.key}
              label={slot.label}
              desc={slot.desc}
              value={siteImages[slot.key]}
              onChange={url => setSiteImages(prev => ({ ...prev, [slot.key]: url }))}
            />
          ))}
        </div>
      </AdminCard>

      {/* Save all photos */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
        {imagesSaved && <span style={{ display: 'flex', alignItems: 'center', fontSize: 13, color: '#5E6F58' }}>✓ Photos saved.</span>}
        <button
          onClick={saveImages}
          style={{ padding: '11px 22px', border: 'none', borderRadius: 10, background: '#263D35', color: '#F8F6F1', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}
        >
          Save photos
        </button>
      </div>

      <AdminCard title="Property">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,260px),1fr))', gap: '14px 18px' }}>
          {field('Property name', prop.name, v => setProp(p => ({ ...p, name: v })))}
          {field('Tagline', prop.tagline, v => setProp(p => ({ ...p, tagline: v })))}
          {field('Short blurb (footer)', prop.blurb, v => setProp(p => ({ ...p, blurb: v })))}
        </div>
      </AdminCard>

      <AdminCard title="Contact info" desc="Shown in the footer, contact page and booking sidebar.">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,260px),1fr))', gap: '14px 18px' }}>
          {field('Email', contactData.email, v => setContact(c => ({ ...c, email: v })))}
          {field('Phone', contactData.phone, v => setContact(c => ({ ...c, phone: v })))}
          {field('WhatsApp URL', contactData.whatsapp, v => setContact(c => ({ ...c, whatsapp: v })))}
          {field('Area / Location', contactData.area, v => setContact(c => ({ ...c, area: v })))}
        </div>
      </AdminCard>

      <AdminCard title="Home page">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,260px),1fr))', gap: '14px 18px' }}>
          {field('Hero eyebrow', home.heroEyebrow, v => setHome(h => ({ ...h, heroEyebrow: v })))}
          {field('Hero title', home.heroTitle, v => setHome(h => ({ ...h, heroTitle: v })))}
          {field('Hero subtitle', home.heroSubtitle, v => setHome(h => ({ ...h, heroSubtitle: v })))}
          {field('Hero primary CTA label', home.heroPrimary, v => setHome(h => ({ ...h, heroPrimary: v })))}
          {field('Hero secondary CTA label', home.heroSecondary, v => setHome(h => ({ ...h, heroSecondary: v })))}
          {field('Welcome title', home.welcomeTitle, v => setHome(h => ({ ...h, welcomeTitle: v })))}
          {field('Welcome body', home.welcomeBody, v => setHome(h => ({ ...h, welcomeBody: v })), true)}
          {field('CTA section title', home.ctaTitle, v => setHome(h => ({ ...h, ctaTitle: v })))}
          {field('CTA section body', home.ctaBody, v => setHome(h => ({ ...h, ctaBody: v })))}
        </div>
      </AdminCard>

      <AdminCard title="About page">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,260px),1fr))', gap: '14px 18px' }}>
          {field('Page title', about.title, v => setAbout(a => ({ ...a, title: v })))}
          {field('Story section title', about.storyTitle, v => setAbout(a => ({ ...a, storyTitle: v })))}
          {field('Story body paragraph 1', about.storyBody1, v => setAbout(a => ({ ...a, storyBody1: v })), true)}
          {field('Story body paragraph 2', about.storyBody2, v => setAbout(a => ({ ...a, storyBody2: v })), true)}
        </div>
      </AdminCard>

      <AdminCard title="Booking page (placeholder)">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,260px),1fr))', gap: '14px 18px' }}>
          {field('Heading', booking.heading, v => setBooking(b => ({ ...b, heading: v })))}
          {field('Subheading', booking.subheading, v => setBooking(b => ({ ...b, subheading: v })))}
          {field('Message', booking.message, v => setBooking(b => ({ ...b, message: v })), true)}
          {field('Primary button label', booking.primaryLabel, v => setBooking(b => ({ ...b, primaryLabel: v })))}
          {field('Secondary button label', booking.secondaryLabel, v => setBooking(b => ({ ...b, secondaryLabel: v })))}
        </div>
      </AdminCard>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
        {saved && <span style={{ display: 'flex', alignItems: 'center', fontSize: 13, color: '#5E6F58' }}>✓ Changes noted — connect a database to persist them.</span>}
        <button onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 2500) }} style={{ padding: '11px 22px', border: 'none', borderRadius: 10, background: '#263D35', color: '#F8F6F1', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>Save changes</button>
      </div>
    </>
  )
}
