import React from 'react';  
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";
import Nav from './Nav';
import Header from './Header';
import Footer from './Footer';
import Vetement from '../Categorie/Vetement';
import Meuble from '../Categorie/Meuble';
import Accessoire from '../Categorie/Accessoire';
import Informatique from '../Categorie/Informatique';

const Layout = ({ children }) => (
  <Router>
    <div style={{ height: 'auto', overflow: 'auto' }}>
      <div className="fixed-top">
        <Header />
        <Nav />
      </div>
      <div style={{ paddingTop: '70px' }}>
        { children }
      </div>
      <div className="fixed-bottom">
        <Footer />
      </div>
    </div>
    <Switch>
      <Route path="/Vetement" component={Vetement} />
      <Route path="/Meuble" component={Meuble} />
      <Route path="/Informatique" component={Informatique} />
      <Route path="/Accessoire" component={Accessoire} />
    </Switch>
  </Router>
);

export default Layout;
