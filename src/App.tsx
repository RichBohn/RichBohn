import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import CrmStackPage from './pages/CrmStackPage'
import CategoryPage from './pages/CategoryPage'
import SnapshotPage from './pages/SnapshotPage'
import AboutPage from './pages/AboutPage'
import ForDevelopersPage from './pages/ForDevelopersPage'
import ForExecutivesPage from './pages/ForExecutivesPage'
import ContactPage from './pages/ContactPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="crm-stack" element={<CrmStackPage />} />
        <Route path="category/:slug" element={<CategoryPage />} />
        <Route path="snapshot/:slug" element={<SnapshotPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="for-developers" element={<ForDevelopersPage />} />
        <Route path="for-executives" element={<ForExecutivesPage />} />
        <Route path="contact" element={<ContactPage />} />
      </Route>
    </Routes>
  )
}
