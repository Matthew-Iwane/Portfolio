// react
import { lazy } from 'react'

// react router dom
import {
  createBrowserRouter,
  RouterProvider,
  Route,
  createRoutesFromElements
} from 'react-router-dom'

// home is the landing page, so keep it in the main bundle
import Home from "./pages/Home"

// other pages are split into their own chunks and loaded on demand
const Resume = lazy(() => import("./pages/Resume"))
const About = lazy(() => import("./pages/About"))
const Work = lazy(() => import("./pages/Work"))

// error page pulls in three.js, so it should only load when needed
const Error = lazy(() => import('./pages/Error'))

// layouts
import Root from './layouts/root'

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Root />}>
      <Route index element={<Home/>}/>
      <Route path="resume" element={<Resume/>}/>
      <Route path="about" element={<About />}/>
      <Route path="work" element={<Work />}/>

      <Route path="*" element={<Error/>}/>
    </Route>
  )
)

function App() {
  return (
    <RouterProvider router = {router} />
  )
}

export default App
