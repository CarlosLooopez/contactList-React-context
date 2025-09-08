// src/routes.jsx
import { createBrowserRouter, Navigate } from "react-router-dom";
import ContactList from "./components/ContactList";
// import ContactForm from "./components/ContactForm";

export const router = createBrowserRouter([
  // Redirige la raíz a /contacts
  { path: "/", element: <Navigate to="/contacts" replace /> },

  // Lista de contactos
  { path: "/contacts", element: <ContactList /> },

  // Formulario para agregar
//  { path: "/contacts/add", element: <ContactForm /> },
]);