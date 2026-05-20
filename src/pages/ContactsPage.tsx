import React from 'react';
import { useInstitutions } from '@hooks/useInstitutions';
import Institution from '@components/contacts/Institution';

/**
 * Contacts page displaying all institutions with their details and contact persons.
 */
const ContactsPage: React.FC = () => {
  const { institutions, loading, error } = useInstitutions();

  if (loading) {
    return (
      <div className="contacts-page">
        <div className="container">
          <h1 className="page-title">Contacts</h1>
          <p>Loading institutions...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="contacts-page">
        <div className="container">
          <h1 className="page-title">Contacts</h1>
          <p className="error-message">Failed to load institutions: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="contacts-page">
      <div className="container">
        <h1 className="page-title">Contacts</h1>
        <p className="page-intro">
          Find contact information for all participating institutions in the Czech Herbarium Network.
        </p>
        
        <div className="institutions-grid">
          {institutions.map((institution) => (
            <Institution key={institution.id} institution={institution} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContactsPage;
