'use client';

import { createContext, useContext, useState } from 'react';
import { Listing } from '@/types/listing';
import EmailInquiryModal from './EmailInquiryModal';
import MessengerLeaveModal from './MessengerLeaveModal';

const ERIC_SON_MESSENGER_URL = 'https://m.me/eric.son.999486';

interface ContactModalContextType {
  openEmailModal: (preselectedPropertyTitle?: string) => void;
  closeEmailModal: () => void;
  openMessengerModal: (propertyTitle?: string) => void;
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
  const [messengerPropertyTitle, setMessengerPropertyTitle] = useState<string | null>(null);

  const openEmailModal = (propertyTitle?: string) => {
    setPreselectedProperty(propertyTitle ?? null);
    setIsEmailOpen(true);
  };

  const closeEmailModal = () => {
    setIsEmailOpen(false);
    setPreselectedProperty(null);
  };

  const openMessengerModal = (propertyTitle?: string) => {
    setMessengerPropertyTitle(propertyTitle ?? null);
    setIsMessengerOpen(true);
  };

  const closeMessengerModal = () => {
    setIsMessengerOpen(false);
    setMessengerPropertyTitle(null);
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
        messengerUrl={ERIC_SON_MESSENGER_URL}
        recipientName="Eric Son"
        propertyTitle={messengerPropertyTitle}
      />
    </ContactModalContext.Provider>
  );
}