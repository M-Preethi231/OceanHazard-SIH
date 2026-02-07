'use client'
import { useEffect } from 'react'
import { onSnapshot, collection } from 'firebase/firestore'
import { db } from '../lib/firebase'

export default function Map() {
  useEffect(() => {
    const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
    if (!key) {
      console.error("Google Maps API key is missing!")
      return
    }

    const id = 'gmaps-script'
    if (!document.getElementById(id)) {
      const script = document.createElement('script')
      script.id = id
      script.src = `https://maps.googleapis.com/maps/api/js?key=${key}`
      script.async = true
      script.defer = true
      document.head.appendChild(script)
      script.onload = () => initMap()
      script.onerror = () => console.error("Failed to load Google Maps script")
    } else {
      initMap()
    }

    function initMap() {
      if (!(window.google && window.google.maps)) {
        console.error("Google Maps is not available!")
        return
      }

      const center = { lat: 11.0, lng: 78.0 }
      const map = new window.google.maps.Map(document.getElementById('map')!, {
        center,
        zoom: 6,
      })

      // Listen for changes and add markers
      const unsubscribe = onSnapshot(collection(db, 'reports'), (snapshot) => {
        snapshot.docs.forEach((doc) => {
          const d = doc.data()
          if (d.location && d.location.lat && d.location.lng) {
            new window.google.maps.Marker({
              position: { lat: d.location.lat, lng: d.location.lng },
              map,
            })
          }
        })
      })

      // Cleanup listener on unmount
      return () => {
        unsubscribe()
      }
    }
  }, [])

  return <div id="map" style={{ width: '100%', height: '100%' }} />
}
