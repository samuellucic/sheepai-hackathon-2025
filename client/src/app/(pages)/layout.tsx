'use client';

import React, { ReactNode } from 'react';
import { UserContextProvider } from '../contexts/UserContext';

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <UserContextProvider>
      <main>{children}</main>
    </UserContextProvider>
  );
};

export default Layout;
