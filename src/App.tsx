import React, { useState } from 'react';
import ContactList from './components/ContactList/ContactList';
import ContactForm from './components/ContactForm/ContactForm';
import { Contact } from './store/contactsSlice';
import {
  GlobalStyle,
  PageWrapper,
  Header,
  AppTitle,
  AddButton,
  Main,
} from './App.styles';

const App: React.FC = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [contactToEdit, setContactToEdit] = useState<Contact | null>(null);

  const openAddForm = () => {
    setContactToEdit(null);
    setIsFormOpen(true);
  };

  const openEditForm = (contact: Contact) => {
    setContactToEdit(contact);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setContactToEdit(null);
  };

  return (
    <>
      <GlobalStyle />
      <PageWrapper>
        <Header>
          <AppTitle>📋 Lista de Contatos</AppTitle>
          <AddButton onClick={openAddForm}>+ Novo Contato</AddButton>
        </Header>

        <Main>
          <ContactList onEdit={openEditForm} />
        </Main>

        {isFormOpen && (
          <ContactForm contactToEdit={contactToEdit} onClose={closeForm} />
        )}
      </PageWrapper>
    </>
  );
};

export default App;
