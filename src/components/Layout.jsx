import React from 'react';
import Header from './Header';
import FooterNav from './FooterNav';
import './Layout.css';

function Layout({ children, user, activeTab, setActiveTab, cartItemCount }) {
  return (
    <div className="layout-container">
      <Header user={user} />
      <main className="layout-content">
        {children}
      </main>
      <FooterNav 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        cartItemCount={cartItemCount} 
      />
    </div>
  );
}

export default Layout;