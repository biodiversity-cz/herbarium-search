import React from 'react';
import { Institution as InstitutionType } from '@types';
import { useInstitutionContacts } from '@hooks/useInstitutionContacts';
import ContactPerson from './ContactPerson';

interface InstitutionProps {
  institution: InstitutionType;
}

/**
 * Component that displays an institution with its logo, name, address, and contact persons.
 * Layout: Full width row with logo on left (max 150px) and contacts list on right.
 */
const Institution: React.FC<InstitutionProps> = ({ institution }) => {
  const { contacts, loading } = useInstitutionContacts(institution.id);

  return (
    <div className="institution-card">
      <div className="institution-header">
        <div className="institution-logo-section">
          <img 
            src={institution.logoUrl} 
            alt={`${institution.fullname} logo`}
            className="institution-logo"
          />
          <div className="institution-details">
            <h3 className="institution-name">{institution.fullname}</h3>
            <p className="institution-acronym">{institution.acronym}</p>
            <p className="institution-address">{institution.address}</p>
          </div>
        </div>
      </div>
      
      <div className="institution-contacts">
        <h4>Contact Persons</h4>
        {loading ? (
          <p className="loading-contacts">Loading contacts...</p>
        ) : contacts.length > 0 ? (
          <div className="contact-persons-list">
            {contacts.map((contact) => (
              <ContactPerson key={contact.id} contact={contact} />
            ))}
          </div>
        ) : (
          <p className="no-contacts">No contact persons available</p>
        )}
      </div>
    </div>
  );
};

export default Institution;
