import { Routes, Route } from 'react-router-dom'
import Blobs   from './components/layout/Blobs'
import Navbar  from './components/layout/Navbar'
import Footer  from './components/layout/Footer'
import Home    from './pages/Home'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <>
      <Blobs />
      <Navbar />
      <main>
        <Routes>
          <Route path="/"  element={<Home />} />
          <Route path="*"  element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
