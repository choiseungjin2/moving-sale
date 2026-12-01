import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import HomePage from './components/HomePage.jsx'
import AdminPage from './components/AdminPage.jsx'
import ItemDetail from './components/ItemDetail.jsx'
import ContactSheet from './components/ContactSheet.jsx'
import { ToastHost, useToast } from './components/ui.jsx'
import { loadData, saveData } from './lib/storage.js'
import { errorText, fetchSharedState, getAdminPin, postAction, setAdminPin } from './lib/api.js'

const STATUS_FROM_SHARED = { available: 'selling', reserved: 'reserved', sold: 'sold' }
const POLL_MS = 20000

function parseRoute(hash) {
  const clean = String(hash || '').replace(/^#\/?/, '')
  if (clean.startsWith('admin')) return { name: 'admin' }
  const item = clean.match(/^item\/(.+)$/)
  if (item) return { name: 'item', id: item[1] }
  return { name: 'home' }
}

export default function App() {
  const [data, setData] = useState(() => loadData())
  const [shared, setShared] = useState(null)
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

  const refreshShared = useCallback(async () => {
    const next = await fetchSharedState()
    if (next) setShared(next)
    return next
  }, [])

  // shared reservation state: load on entry, then every 20s (and when the tab
  // comes back to the foreground) so every visitor sees the same status.
  useEffect(() => {
    let alive = true
    const tick = async () => {
      const next = await fetchSharedState()
      if (alive && next) setShared(next)
    }
    tick()
    const timer = window.setInterval(tick, POLL_MS)
    const onVisible = () => {
      if (document.visibilityState === 'visible') tick()
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      alive = false
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', onVisible)
    }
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

  const sharedOn = !!shared?.configured

  // Server status wins over whatever this browser had stored locally.
  const viewData = useMemo(() => {
    if (!sharedOn) return data
    const map = shared.items || {}
    return {
      ...data,
      items: data.items.map((item) => {
        const row = map[item.id]
        if (!row) return item
        return {
          ...item,
          status: STATUS_FROM_SHARED[row.status] || item.status,
          waitlistCount: Number(row.waitlistCount) || 0,
          reservedAt: row.reservedAt || null,
        }
      }),
    }
  }, [data, shared, sharedOn])

  const reserveItem = useCallback(
    async (item, person) => {
      const result = await postAction({ action: 'reserve', itemId: item.id, ...person })
      if (result.ok) {
        if (result.data) setShared(result.data)
        await refreshShared()
        notify('예약 완료! 판매자가 확인하고 연락드려요')
      } else {
        notify(errorText(result))
        if (result.status === 409) await refreshShared()
      }
      return result
    },
    [notify, refreshShared],
  )

  const joinWaitlist = useCallback(
    async (item, person) => {
      const result = await postAction({ action: 'waitlist', itemId: item.id, ...person })
      if (result.ok) {
        if (result.data) setShared(result.data)
        await refreshShared()
        notify(`대기 ${result.data?.waitlistCount ?? ''}번째로 신청했어요`)
      } else {
        notify(errorText(result))
        if (result.status === 409) await refreshShared()
      }
      return result
    },
    [notify, refreshShared],
  )

  const requestBulk = useCallback(
    async (payload) => {
      const result = await postAction({ action: 'bulk_request', ...payload })
      if (result.ok) {
        if (result.data) setShared(result.data)
        await refreshShared()
        notify('일괄 양도 신청을 접수했어요')
      } else {
        notify(errorText(result))
      }
      return result
    },
    [notify, refreshShared],
  )

  const adminAction = useCallback(
    async (action, payload = {}) => {
      const result = await postAction({ action, adminPin: getAdminPin(), ...payload })
      if (result.ok) {
        if (result.data) setShared(result.data)
      } else {
        notify(errorText(result))
      }
      return result
    },
    [notify],
  )

  // PIN check goes to the server when the shared store is live, so the PIN that
  // protects the contacts is the one the API enforces — the bundle never holds
  // it. Only a local copy (no API) falls back to the PIN saved in settings.
  const verifyPin = useCallback(
    async (pin) => {
      if (sharedOn) {
        const res = await fetchSharedState({ adminPin: pin })
        if (res) return res.admin === true
      }
      const local = String(data.settings.pin || '')
      return local.length === 4 && String(pin) === local
    },
    [sharedOn, data.settings.pin],
  )

  const unlockAdmin = useCallback(
    (pin) => {
      setAdminPin(pin)
      refreshShared()
    },
    [refreshShared],
  )

  const detailItem = route.name === 'item' ? viewData.items.find((item) => item.id === route.id) : null
  const closeDetail = () => {
    window.location.hash = '#/'
  }

  if (route.name === 'admin') {
    return (
      <>
        <AdminPage
          data={viewData}
          update={update}
          notify={notify}
          onExit={() => (window.location.hash = '#/')}
          shared={shared}
          sharedOn={sharedOn}
          adminAction={adminAction}
          refreshShared={refreshShared}
          verifyPin={verifyPin}
          unlockAdmin={unlockAdmin}
          lockAdmin={() => setAdminPin('')}
        />
        <ToastHost toast={toast} />
      </>
    )
  }

  return (
    <>
      <HomePage
        data={viewData}
        filter={filter}
        setFilter={setFilter}
        query={query}
        setQuery={setQuery}
        shared={shared}
        sharedOn={sharedOn}
        onBulkRequest={requestBulk}
      />

      <ItemDetail
        item={detailItem}
        settings={data.settings}
        sharedOn={sharedOn}
        onClose={closeDetail}
        onInquire={(item) => setContactItem(item)}
        onReserve={reserveItem}
        onWaitlist={joinWaitlist}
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
