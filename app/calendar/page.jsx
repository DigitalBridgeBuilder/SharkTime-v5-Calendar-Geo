'use client'
import { useEffect, useState } from 'react'

export default function CalendarPage() {
  const [lat, setLat] = useState(null)
  const [lon, setLon] = useState(null)
  const [notice, setNotice] = useState('')
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)

  async function loadCalendar(nextLat, nextLon) {
    setLoading(true)
    const params = new URLSearchParams()
    if (nextLat != null && nextLon != null) {
      params.set('lat', String(nextLat))
      params.set('lon', String(nextLon))
    }
    const res = await fetch('/api/calendar?' + params.toString(), { cache: 'no-store' })
    const data = await res.json()
    setItems(data)
    setLoading(false)
  }

  function useMyLocation() {
    if (!navigator.geolocation) {
      setNotice('Location not available')
      loadCalendar(null, null)
      return
    }
    navigator.geolocation.getCurrentPosition(
      pos => {
        const { latitude, longitude } = pos.coords
        setLat(latitude)
        setLon(longitude)
        setNotice('')
        loadCalendar(latitude, longitude)
      },
      () => {
        setNotice('Location blocked. Using default area')
        loadCalendar(null, null)
      },
      { enableHighAccuracy: true, timeout: 8000 }
    )
  }

  useEffect(() => {
    useMyLocation()
  }, [])

  return (
    <main className="container">
      <div className="toolbar">
        <button onClick={useMyLocation}>Use my location</button>
        {lat != null && lon != null && (
          <span className="pill">Lat {lat.toFixed(3)} • Lon {lon.toFixed(3)}</span>
        )}
        {notice && <span className="pill warning">{notice}</span>}
      </div>

      <div className="title">Calendar</div>
      {loading && <div className="label">Loading...</div>}
      <div className="list">
        {items.map(it => (
          <div key={it.id} className="card">
            <div><strong>{it.title}</strong></div>
            <div className="label">{it.subtitle}</div>
          </div>
        ))}
        {!loading && items.length===0 && (
          <div className="card label">No items. Try the button above.</div>
        )}
      </div>
    </main>
  )
}
