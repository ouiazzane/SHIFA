import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import CalendarPage from './components/CalendarPage'
import type { Disponibilite } from './types/models'

function App() {

  const handleSlotConfirm = (slot: Disponibilite): void => {
    console.log('Créneau confirmé :', slot)
  }

  return (
    <BrowserRouter>
      <Routes>

        {/* Page d'accueil — garde ton contenu Vite ou remplace */}
        <Route path="/" element={<h1>Accueil Cabinet Pédiatrique</h1>} />

        {/* Page calendrier — accessible via /rendez-vous */}
        <Route
          path="/rendez-vous"
          element={
            <CalendarPage
              practitionerId="64abc123"
              practitionerName="Dr. Amina Bensouda"
              onSlotConfirm={handleSlotConfirm}
            />
          }
        />

      </Routes>
    </BrowserRouter>
  )
}

export default App
