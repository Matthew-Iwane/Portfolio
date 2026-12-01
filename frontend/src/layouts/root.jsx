import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { Navigation } from '../components/nav/Navigation'
import Loader from '../components/shared/loader/Loader'

const Root = () => {
  return (
    <div className="root-layout">
      <header>
        <Navigation />
      </header>
      <main>
        <Suspense fallback={<div className="page-loader"><Loader /></div>}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  )
}

export default Root
