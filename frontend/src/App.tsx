import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import CalendarPage from './components/calendirier/CalendarPage'
import type { Disponibilite } from './types/models'
import PractitionerList from "./components/practicioner/PractitionerList";
import PractitionerDetail from "./components/practicioner/PractitionerDetail";

function App() {

  const handleSlotConfirm = (slot: Disponibilite): void => {
    console.log('Créneau confirmé :', slot)
  }

  return (
    <BrowserRouter>
      <Routes>

        {/* ✅ Page principale = liste */}
        <Route path="/" element={<PractitionerList />} />

        {/* ✅ Détail */}
        <Route path="/practitioners/:id" element={<PractitionerDetail />} />

        {/* ✅ Calendrier */}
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