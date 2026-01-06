import { useSearchParams } from 'react-router-dom'

export const useQueryParam = () => {

  const [searchParams, setSearchParams] = useSearchParams()

  const get = (key: string) => {
    return searchParams.get(key)
  }

  const set = (key: string, value: string | number) => {
    setSearchParams(prev => {
      prev.set(key, String(value))
      return prev
    })
  }

  const remove = (key: string) => {
    setSearchParams(prev => {
      prev.delete(key)
      return prev
    })
  }

  return {
    get,
    set,
    remove,
  }
}
