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
import  AdminDashboard from './components/admin/AdminDashboard'
import HomePagePatient from "./components/patient/accueil";
import PatientLayout from "./components/patient/headerpatient";
import API from './api/axios'

import PraticienLayout from "./components/interfacepraticien/PraticienLayout";

import Dashboard from "./components/interfacepraticien/Dashboard";

import Disponibilites from "./components/interfacepraticien/Disponibilites";

import RendezVous from "./components/interfacepraticien/RendezVous";
import type { Disponibilite } from './types/index'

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
        <Route
  path="/accueilpatient" 
  element={<HomePagePatient />}
/>
       {/* ✅ Login */}
<Route
  path="/login"
  element={<LoginPage />}
/>
        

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

 

  {/* ✅ Modifier rendez-vous */}
  <Route
    path="/rdv/edit/:id"
    element={<EditAppointmentWrapper />}
  />
  <Route path="/admin/rendez-vous" element={<AdminRendezVous />} />
  <Route path="/register" element={<Register />} />
  <Route path="/admin/admininterface" element={< AdminDashboard/>} />

   {/* ALL PATIENT PAGES INSIDE SAME HEADER */}
        <Route element={<PatientLayout />}>
{/* ✅ Liste praticiens */}
        <Route path="/praticiens" element={<PractitionerList />} />
 {/* ✅ Mes rendez-vous */}
  <Route
    path="/my-appointments"
    element={<MyAppointments />}
  />        </Route>
  {/* =========================
    PRATICIEN INTERFACE
========================= */}

<Route element={<PraticienLayout />}>

  {/* Dashboard */}
  <Route
    path="/praticien/dashboard"
    element={<Dashboard />}
  />

  {/* Disponibilités */}
  <Route
    path="/praticien/disponibilites"
    element={<Disponibilites />}
  />

  {/* Rendez-vous */}
  <Route
    path="/praticien/rendezvous"
    element={<RendezVous />}
  />

</Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App

