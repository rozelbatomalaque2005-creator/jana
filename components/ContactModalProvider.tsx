'use client';

import { createContext, useContext, useState } from 'react';
import { Listing } from '@/types/listing';
import EmailInquiryModal from './EmailInquiryModal';

interface ContactModalContextType {
  openEmailModal: (preselectedPropertyTitle?: string) => void;
  closeEmailModal: () => void;
}

const ContactModalContext = createContext<ContactModalContextType>({
  openEmailModal: () => {},
  closeEmailModal: () => {},
});

export function useContactModal() {
  return useContext(ContactModalContext);
}

interface ContactModalProviderProps {
  children: React.ReactNode;
  listings?: Listing[];
}

export function ContactModalProvider({
  children,
  listings = [],
}: ContactModalProviderProps) {
  const [isEmailOpen, setIsEmailOpen] = useState(false);
  const [preselectedProperty, setPreselectedProperty] = useState<string | null>(null);

  const openEmailModal = (propertyTitle?: string) => {
    setPreselectedProperty(propertyTitle ?? null);
    setIsEmailOpen(true);
  };

  const closeEmailModal = () => {
    setIsEmailOpen(false);
    setPreselectedProperty(null);
  };

  return (
    <ContactModalContext.Provider value={{ openEmailModal, closeEmailModal }}>
      {children}
      <EmailInquiryModal
        isOpen={isEmailOpen}
        onClose={closeEmailModal}
        listings={listings}
        preselectedProperty={preselectedProperty}
      />
    </ContactModalContext.Provider>
  );
}