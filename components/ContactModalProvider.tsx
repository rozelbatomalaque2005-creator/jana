'use client';

import { createContext, useContext, useState } from 'react';
import { Listing } from '@/types/listing';
import EmailInquiryModal from './EmailInquiryModal';
import MessengerLeaveModal from './MessengerLeaveModal';

const ERIC_SON_MESSENGER_URL = 'https://m.me/ERIC_SON_USERNAME_OR_ID';

interface ContactModalContextType {
  openEmailModal: (preselectedPropertyTitle?: string) => void;
  closeEmailModal: () => void;
  openMessengerModal: (customUrl?: string, recipientName?: string) => void;
  closeMessengerModal: () => void;
}

const ContactModalContext = createContext<ContactModalContextType>({
  openEmailModal: () => {},
  closeEmailModal: () => {},
  openMessengerModal: () => {},
  closeMessengerModal: () => {},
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

  const [isMessengerOpen, setIsMessengerOpen] = useState(false);
  const [messengerUrl, setMessengerUrl] = useState(ERIC_SON_MESSENGER_URL);
  const [messengerRecipient, setMessengerRecipient] = useState('Eric Son');

  const openEmailModal = (propertyTitle?: string) => {
    setPreselectedProperty(propertyTitle ?? null);
    setIsEmailOpen(true);
  };

  const closeEmailModal = () => {
    setIsEmailOpen(false);
    setPreselectedProperty(null);
  };

  const openMessengerModal = (customUrl?: string, recipientName?: string) => {
    setMessengerUrl(customUrl || ERIC_SON_MESSENGER_URL);
    setMessengerRecipient(recipientName || 'Eric Son');
    setIsMessengerOpen(true);
  };

  const closeMessengerModal = () => {
    setIsMessengerOpen(false);
  };

  return (
    <ContactModalContext.Provider
      value={{
        openEmailModal,
        closeEmailModal,
        openMessengerModal,
        closeMessengerModal,
      }}
    >
      {children}

      <EmailInquiryModal
        isOpen={isEmailOpen}
        onClose={closeEmailModal}
        listings={listings}
        preselectedProperty={preselectedProperty}
      />

      <MessengerLeaveModal
        isOpen={isMessengerOpen}
        onClose={closeMessengerModal}
        messengerUrl={messengerUrl}
        recipientName={messengerRecipient}
      />
    </ContactModalContext.Provider>
  );
}