'use client';

import React, { ReactNode } from 'react';
import Header from '../components/Header/Header';
import { UserContextProvider } from '../contexts/UserContext';

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <UserContextProvider>
      <Header />
      <main>{children}</main>
    </UserContextProvider>
  );
};

export default Layout;
