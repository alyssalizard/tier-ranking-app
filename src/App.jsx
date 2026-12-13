import { Route, Routes } from 'react-router-dom'
import LandingPage from './pages/LandingPage.jsx'
import ListEditorPage from './pages/ListEditorPage.jsx'
import ListsPage from './pages/ListsPage.jsx'
import NotAvailablePage from './pages/NotAvailablePage.jsx'
import SharedListPage from './pages/SharedListPage.jsx'
import ProtectedRoute from './components/layout/ProtectedRoute.jsx'
import Toast from './components/ui/Toast.jsx'
import useSaveStatus from './hooks/useSaveStatus.js'

function App() {
  const { hasError, isRetrying, retry } = useSaveStatus()

  return (
    <>
      <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/lists" element={<ListsPage />} />
        <Route path="/lists/:listId" element={<ListEditorPage />} />
      </Route>
      <Route path="/s/:shareId" element={<SharedListPage />} />
      <Route path="*" element={<NotAvailablePage />} />
      </Routes>
      {hasError ? (
        <Toast
          message="Couldn't save"
          actionLabel={isRetrying ? 'Retrying…' : 'Retry'}
          actionDisabled={isRetrying}
          onAction={retry}
        />
      ) : null}
    </>
  )
}

export default App