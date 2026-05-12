import { BrowserRouter, Routes, Route, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'

import './App.css'

import CalendarPage from './components/calendirier/CalendarPage'
import PractitionerList from './components/practicioner/PractitionerList'
import PractitionerDetail from './components/practicioner/PractitionerDetail'
import BookingStepper from './components/booking/BookingStepper'
import MyAppointments from './components/booking/MyAppointments'
import EditAppointment from './components/booking/EditAppointment'
import AdminRendezVous from './components/admin/AdminRendezVous'
import LoginPage from './authentification/login'
import HomePage from "./pages/HomePage";
import Register from './authentification/register';
import  AdminDashboard from './components/admin/AdminInterface'

import API from './api/axios'

import type { Disponibilite } from './types/models'

interface Practitioner {
  _id: string
  nom: string
  prenom: string
}

function CalendarPageWrapper({
  onSlotConfirm,
}: {
  onSlotConfirm: (slot: Disponibilite) => void
}) {
  const { id } = useParams()

  const [practitioner, setPractitioner] =
    useState<Practitioner | null>(null)

  useEffect(() => {
    const fetchPractitioner = async () => {
      try {
        const res = await API.get(`/practitioners/${id}`)
        setPractitioner(res.data)
      } catch (err) {
        console.error(err)
      }
    }

    if (id) {
      fetchPractitioner()
    }
  }, [id])

  if (!practitioner) {
    return <p>Chargement...</p>
  }

  return (
    <CalendarPage
      practitionerId={practitioner._id}
      practitionerName={`Dr. ${practitioner.prenom} ${practitioner.nom}`}
      onSlotConfirm={onSlotConfirm}
    />
  )
}
function EditAppointmentWrapper() {
  const { id } = useParams()

  if (!id) {
    return <p>Rendez-vous introuvable</p>
  }

  return <EditAppointment id={id} />
}

function App() {
  const handleSlotConfirm = (slot: Disponibilite): void => {
    console.log('Créneau confirmé :', slot)
  }

  return (
    <BrowserRouter>
      <Routes>
         {/* =========================
            HOME PAGE
        ========================== */}
        <Route
          path="/"
          element={<HomePage />}
        />
       {/* ✅ Login */}
<Route
  path="/login"
  element={<LoginPage />}
/>
        {/* ✅ Liste praticiens */}
        <Route path="/praticiens" element={<PractitionerList />} />

        {/* ✅ Détail praticien */}
        <Route
          path="/practitioners/:id"
          element={<PractitionerDetail />}
        />

        {/* ✅ Calendrier dynamique */}
        <Route
          path="/rendez-vous/:id"
          element={
            <CalendarPageWrapper
              onSlotConfirm={handleSlotConfirm}
            />
          }
        />
 {/* ✅ Booking */}
  <Route
    path="/booking/:practitionerId"
    element={<BookingStepper />}
  />

  {/* ✅ Mes rendez-vous */}
  <Route
    path="/my-appointments"
    element={<MyAppointments />}
  />

  {/* ✅ Modifier rendez-vous */}
  <Route
    path="/rdv/edit/:id"
    element={<EditAppointmentWrapper />}
  />
  <Route path="/admin/rendez-vous" element={<AdminRendezVous />} />
  <Route path="/register" element={<Register />} />
  <Route path="/admin/admininterface" element={< AdminDashboard/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App