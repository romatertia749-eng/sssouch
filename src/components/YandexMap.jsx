import { useEffect, useRef } from 'react'

function YandexMap({ markers }) {
  const mapRef = useRef(null)
  const mapInstanceRef = useRef(null)

  useEffect(() => {
    if (mapInstanceRef.current) return

    const init = () => {
      if (mapInstanceRef.current) return
      const center = [59.887, 30.317]
      const map = new window.ymaps.Map(mapRef.current, {
        center,
        zoom: 12,
        controls: ['zoomControl', 'fullscreenControl']
      })

      ;(markers || []).forEach(marker => {
        const placemark = new window.ymaps.Placemark(
          [marker.lat, marker.lon],
          {
            balloonContent: `<strong>${marker.name}</strong><br>${marker.address}`,
            hintContent: marker.name
          },
          {
            preset: 'islands#circleIcon',
            iconColor: marker.color === 'red' ? '#ef4444' : marker.color === 'blue' ? '#3b82f6' : '#10b981'
          }
        )
        map.geoObjects.add(placemark)
      })

      mapInstanceRef.current = map
    }

    if (window.ymaps) {
      window.ymaps.ready(init)
    } else {
      const script = document.createElement('script')
      script.src = 'https://api-maps.yandex.ru/2.1/?lang=ru_RU'
      script.async = true
      script.onload = () => window.ymaps && window.ymaps.ready(init)
      document.head.appendChild(script)
    }
  }, [markers])

  // Update markers when the list changes after map initialized
  useEffect(() => {
    const map = mapInstanceRef.current
    if (!map || !window.ymaps) return

    map.geoObjects.removeAll()
    ;(markers || []).forEach(marker => {
      const placemark = new window.ymaps.Placemark(
        [marker.lat, marker.lon],
        {
          balloonContent: `<strong>${marker.name}</strong><br>${marker.address}`,
          hintContent: marker.name
        },
        {
          preset: 'islands#circleIcon',
          iconColor: marker.color === 'red' ? '#ef4444' : marker.color === 'blue' ? '#3b82f6' : marker.color === 'orange' ? '#f59e0b' : '#10b981'
        }
      )
      map.geoObjects.add(placemark)
    })
  }, [markers])

  return (
    <div ref={mapRef} className="w-full h-full rounded-lg overflow-hidden"></div>
  )
}

export default YandexMap

