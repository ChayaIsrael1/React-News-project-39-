// Step 2: a custom hook that gets JSON from any url.
// It knows nothing about news - you can use it again in every project.

import { useEffect, useState } from "react"

/**
 * @param {string} url - the address to fetch
 * @returns {{ data: any, loading: boolean }}
 *   data    - the JSON that the url returned (null until it arrives)
 *   loading - true while waiting for the answer
 */
export default function useFetch(url) {
  const cached = window.localStorage?.getItem(url)
  const [data, setData] = useState(() => (cached ? JSON.parse(cached) : null))
  const [loading, setLoading] = useState(!data)


  useEffect(() => {
    if (cached) {
      setLoading(false)
      return
    }

    async function callFetch() {
      setLoading(true)
      try {
        const response = await fetch(url)
        const json = await response.json()
        setData(json)
        window.localStorage?.setItem(url, JSON.stringify(json))

        // localStorage.setItem(url, JSON.stringify(json))
      } catch (error) {
        console.error("Fetch error:", error)
      } finally {
        setLoading(false)
      }
    }
    callFetch()
  }, [])
  return { data, loading }
}
