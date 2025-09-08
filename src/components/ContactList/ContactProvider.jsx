import React, { createContext, useState, useEffect, useContext } from 'react';

// 1. CREAR EL CONTEXT
const ContactContext = createContext();

// 2. CONTEXT PROVIDER: Se envuelve la aplicación en este componente
export const ContactProvider = ({ children }) => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true); // Opcional: para manejar estado de carga

  // Obtener contactos de la API al iniciar
  useEffect(() => {
    setLoading(true);
    fetch("https://assets.breatheco.de/apis/fake/contact/agenda/my_agenda")
      .then(res => res.json())
      .then(data => {
        setContacts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching contacts:", err);
        setLoading(false);
      });
  }, []);

  const addContact = (newContact) => {
    fetch("https://assets.breatheco.de/apis/fake/contact/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...newContact, agenda_slug: "my_agenda" })
    })
      .then(res => res.json())
      .then(data => setContacts(prev => [...prev, data]))
      .catch(err => console.error("Error adding contact:", err));
  };

  const updateContact = (updatedContact) => {
    fetch(`https://assets.breatheco.de/apis/fake/contact/${updatedContact.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedContact)
    })
      .then(res => res.json())
      .then(data => {
        setContacts(prev => prev.map(c => c.id === updatedContact.id ? data : c));
      })
      .catch(err => console.error("Error updating contact:", err));
  };

  const deleteContact = (id) => {
    if (!window.confirm('Are you sure you want to delete this contact?')) return;
    
    fetch(`https://assets.breatheco.de/apis/fake/contact/${id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" }
    })
      .then(res => {
        if (res.ok) {
          setContacts(prev => prev.filter(c => c.id !== id));
        } else {
          console.error("Error deleting contact");
        }
      })
      .catch(err => console.error("Error deleting contact:", err));
  };

  return (
    <ContactContext.Provider value={{ 
      contacts, 
      loading,
      addContact, 
      updateContact, 
      deleteContact 
    }}>
      {children}
    </ContactContext.Provider>
  );
};

// 3. CUSTOM HOOK para usar el context fácilmente
export const useContacts = () => {
  const context = useContext(ContactContext);
  if (!context) {
    throw new Error('useContacts must be used within a ContactProvider');
  }
  return context;
};

// 4. EXPORTAR EL CONTEXT (por si necesitas usarlo directamente)
export default ContactContext;

