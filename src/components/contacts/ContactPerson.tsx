import React from 'react';
import { ContactPerson as ContactPersonType } from '@types';

interface ContactPersonProps {
  contact: ContactPersonType;
}

/**
 * Component that displays a single contact person in a row with three columns.
 */
const ContactPerson: React.FC<ContactPersonProps> = ({ contact }) => {
  return (
    <div className="contact-person">
      <div className="contact-person-name">{contact.name}</div>
      <div className="contact-person-position">{contact.position}</div>
      <a href={`mailto:${contact.email}`} className="contact-person-email">
        {contact.email.trim()}
      </a>
    </div>
  );
};

export default ContactPerson;
