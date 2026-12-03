import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { Navigation } from '../components/nav/Navigation'
import Loader from '../components/shared/loader/Loader'

const Root = () => {
  return (
    // honour the OS "reduce motion" setting for every framer-motion animation
    <MotionConfig reducedMotion="user">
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
    </MotionConfig>
  )
}

export default Root
