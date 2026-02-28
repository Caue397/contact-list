import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { Contact } from '../../store/contactsSlice';
import ContactItem from '../ContactItem/ContactItem';
import {
  Grid,
  EmptyState,
  EmptyIcon,
  EmptyText,
  EmptySubText,
} from './ContactList.styles';

interface ContactListProps {
  onEdit: (contact: Contact) => void;
}

const ContactList: React.FC<ContactListProps> = ({ onEdit }) => {
  const contacts = useSelector((state: RootState) => state.contacts.contacts);

  if (contacts.length === 0) {
    return (
      <EmptyState>
        <EmptyIcon>📋</EmptyIcon>
        <EmptyText>Nenhum contato cadastrado</EmptyText>
        <EmptySubText>Clique em "Novo Contato" para começar.</EmptySubText>
      </EmptyState>
    );
  }

  return (
    <Grid>
      {contacts.map((contact) => (
        <ContactItem key={contact.id} contact={contact} onEdit={onEdit} />
      ))}
    </Grid>
  );
};

export default ContactList;
