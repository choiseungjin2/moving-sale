import { useCallback, useEffect, useRef, useState } from 'react'
import HomePage from './components/HomePage.jsx'
import AdminPage from './components/AdminPage.jsx'
import ItemDetail from './components/ItemDetail.jsx'
import ContactSheet from './components/ContactSheet.jsx'
import { ToastHost, useToast } from './components/ui.jsx'
import { loadData, saveData } from './lib/storage.js'

function parseRoute(hash) {
  const clean = String(hash || '').replace(/^#\/?/, '')
  if (clean.startsWith('admin')) return { name: 'admin' }
  const item = clean.match(/^item\/(.+)$/)
  if (item) return { name: 'item', id: item[1] }
  return { name: 'home' }
}

export default function App() {
  const [data, setData] = useState(() => loadData())
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [route, setRoute] = useState(() => parseRoute(window.location.hash))
  const [contactItem, setContactItem] = useState(null)
  const { toast, notify } = useToast()

  const viewed = useRef(new Set())
  const prevRoute = useRef(route.name)

  // persist every change
  useEffect(() => {
    saveData(data)
  }, [data])

  // hash routing (works on static hosts, including GitHub Pages sub-paths)
  useEffect(() => {
    const onHashChange = () => setRoute(parseRoute(window.location.hash))
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  // count a view once per session per item
  useEffect(() => {
    if (route.name !== 'item') return
    if (viewed.current.has(route.id)) return
    viewed.current.add(route.id)
    setData((prev) => {
      if (!prev.items.some((item) => item.id === route.id)) return prev
      return {
        ...prev,
        items: prev.items.map((item) =>
          item.id === route.id ? { ...item, views: (item.views || 0) + 1 } : item,
        ),
      }
    })
  }, [route])

  // keep scroll position when stepping back from a detail view
  useEffect(() => {
    if (route.name !== 'item' && prevRoute.current === 'admin') window.scrollTo({ top: 0 })
    if (route.name === 'admin' && prevRoute.current !== 'admin') window.scrollTo({ top: 0 })
    prevRoute.current = route.name
  }, [route.name])

  useEffect(() => {
    document.title =
      route.name === 'admin'
        ? `관리자 · ${data.settings.title}`
        : route.name === 'item'
          ? `${data.items.find((item) => item.id === route.id)?.title || '물건'} · ${data.settings.title}`
          : `${data.settings.title} · ${data.settings.subtitle}`
  }, [route, data.settings.title, data.settings.subtitle, data.items])

  // if the visited item disappeared, fall back to the list
  useEffect(() => {
    if (route.name === 'item' && !data.items.some((item) => item.id === route.id)) {
      window.location.hash = '#/'
    }
  }, [route, data.items])

  const update = useCallback((updater) => {
    setData((prev) => (typeof updater === 'function' ? updater(prev) : updater))
  }, [])

  const detailItem = route.name === 'item' ? data.items.find((item) => item.id === route.id) : null
  const closeDetail = () => {
    window.location.hash = '#/'
  }

  if (route.name === 'admin') {
    return (
      <>
        <AdminPage data={data} update={update} notify={notify} onExit={() => (window.location.hash = '#/')} />
        <ToastHost toast={toast} />
      </>
    )
  }

  return (
    <>
      <HomePage
        data={data}
        filter={filter}
        setFilter={setFilter}
        query={query}
        setQuery={setQuery}
      />

      <ItemDetail
        item={detailItem}
        settings={data.settings}
        onClose={closeDetail}
        onInquire={(item) => setContactItem(item)}
      />

      <ContactSheet
        item={contactItem}
        settings={data.settings}
        onClose={() => setContactItem(null)}
        notify={notify}
      />

      <ToastHost toast={toast} />
    </>
  )
}
