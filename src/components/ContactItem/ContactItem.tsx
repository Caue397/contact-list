import React from 'react';
import { useDispatch } from 'react-redux';
import { removeContact, Contact } from '../../store/contactsSlice';
import { AppDispatch } from '../../store';
import {
  Card,
  Avatar,
  ContactName,
  InfoRow,
  Icon,
  Divider,
  Actions,
  EditButton,
  DeleteButton,
} from './ContactItem.styles';

interface ContactItemProps {
  contact: Contact;
  onEdit: (contact: Contact) => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(' ').filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const ContactItem: React.FC<ContactItemProps> = ({ contact, onEdit }) => {
  const dispatch = useDispatch<AppDispatch>();

  const handleDelete = () => {
    dispatch(removeContact(contact.id));
  };

  return (
    <Card>
      <Avatar>{getInitials(contact.name)}</Avatar>
      <ContactName>{contact.name}</ContactName>
      <InfoRow>
        <Icon>✉</Icon>
        <span>{contact.email}</span>
      </InfoRow>
      <InfoRow>
        <Icon>☏</Icon>
        <span>{contact.phone}</span>
      </InfoRow>
      <Divider />
      <Actions>
        <EditButton onClick={() => onEdit(contact)}>Editar</EditButton>
        <DeleteButton onClick={handleDelete}>Remover</DeleteButton>
      </Actions>
    </Card>
  );
};

export default ContactItem;
