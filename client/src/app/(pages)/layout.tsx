'use client';

import React, { ReactNode } from 'react';
import Header from '../components/Header/Header';
import styles from './page.module.css';
import { UserContextProvider } from '../contexts/UserContext';

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <UserContextProvider>
      <Header />
      <main className={styles.main}>{children}</main>
    </UserContextProvider>
  );
};

export default Layout;
