import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addContact, editContact, Contact } from '../../store/contactsSlice';
import { AppDispatch } from '../../store';
import {
  Overlay,
  Modal,
  ModalHeader,
  ModalTitle,
  CloseButton,
  Field,
  Label,
  Input,
  ErrorMsg,
  Actions,
  CancelButton,
  SaveButton,
} from './ContactForm.styles';

interface ContactFormProps {
  contactToEdit: Contact | null;
  onClose: () => void;
}

interface FormValues {
  name: string;
  email: string;
  phone: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
}

const emptyForm: FormValues = { name: '', email: '', phone: '' };

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = 'Nome é obrigatório.';
  if (!values.email.trim()) {
    errors.email = 'Email é obrigatório.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Email inválido.';
  }
  if (!values.phone.trim()) errors.phone = 'Telefone é obrigatório.';
  return errors;
}

const ContactForm: React.FC<ContactFormProps> = ({ contactToEdit, onClose }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [values, setValues] = useState<FormValues>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (contactToEdit) {
      setValues({
        name: contactToEdit.name,
        email: contactToEdit.email,
        phone: contactToEdit.phone,
      });
    } else {
      setValues(emptyForm);
    }
    setErrors({});
  }, [contactToEdit]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = () => {
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (contactToEdit) {
      dispatch(editContact({ id: contactToEdit.id, ...values }));
    } else {
      dispatch(addContact(values));
    }
    onClose();
  };

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <Overlay onClick={handleOverlayClick}>
      <Modal>
        <ModalHeader>
          <ModalTitle>
            {contactToEdit ? 'Editar Contato' : 'Novo Contato'}
          </ModalTitle>
          <CloseButton onClick={onClose} aria-label="Fechar">
            &times;
          </CloseButton>
        </ModalHeader>

        <Field>
          <Label htmlFor="name">Nome Completo</Label>
          <Input
            id="name"
            name="name"
            placeholder="Ex: João da Silva"
            value={values.name}
            onChange={handleChange}
            hasError={!!errors.name}
          />
          {errors.name && <ErrorMsg>{errors.name}</ErrorMsg>}
        </Field>

        <Field>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="Ex: joao@email.com"
            value={values.email}
            onChange={handleChange}
            hasError={!!errors.email}
          />
          {errors.email && <ErrorMsg>{errors.email}</ErrorMsg>}
        </Field>

        <Field>
          <Label htmlFor="phone">Telefone</Label>
          <Input
            id="phone"
            name="phone"
            placeholder="Ex: (11) 99999-9999"
            value={values.phone}
            onChange={handleChange}
            hasError={!!errors.phone}
          />
          {errors.phone && <ErrorMsg>{errors.phone}</ErrorMsg>}
        </Field>

        <Actions>
          <CancelButton onClick={onClose}>Cancelar</CancelButton>
          <SaveButton onClick={handleSubmit}>
            {contactToEdit ? 'Salvar' : 'Adicionar'}
          </SaveButton>
        </Actions>
      </Modal>
    </Overlay>
  );
};

export default ContactForm;
