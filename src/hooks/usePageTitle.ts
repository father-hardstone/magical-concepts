import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const usePageTitle = () => {
  const location = useLocation()

  useEffect(() => {
    const getPageTitle = (pathname: string): string => {
      switch (pathname) {
        case '/':
          return 'Meridian'
        case '/concepts/waypoint':
          return 'Waypoint - Meridian'
        case '/concepts/rome':
          return 'Seven Hills Rome - Meridian'
        case '/concepts/celestial-sky-complication':
          return 'Celestial Sky Complication - Meridian'
        default:
          return 'Meridian'
      }
    }

    const newTitle = getPageTitle(location.pathname)
    document.title = newTitle
  }, [location.pathname])
}

export default usePageTitle
