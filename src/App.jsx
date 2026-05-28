import React, { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Home from './page/Home.jsx';
import Layout from './layout/Layout.jsx';
import Register from './page/auth/Register.jsx';
import Dashboard from './dashboard/dashboard.jsx';
import MainDashboard from './dashboard/MainDashboard.jsx';
import FinishSignUp from './page/auth/FinishSignUp.jsx';
import Products from './page/product/Product.jsx';
import AddProduct from './page/product/AddProduct.jsx';
import EditProduct from './page/product/UpdateProduct.jsx';

const App = () => {
  const location = useLocation();

  useEffect(() => {
    const titles = {
      '/': '711 Tohon',
      '/cart': 'Cart. 711 Tohon',
      '/products': 'Products. 711 Tohon',
      '/dashboard': 'Dashboard. 711 Tohon',
      '/register': 'Register. 711 Tohon'
    };

    document.title = titles[location.pathname] || '711 Tohon';
  }, [location.pathname]);

  return (
<>
    <Routes>
      <Route
        path="/"
        element={
          <Layout>
            <Home />
          </Layout>
        }
      />
      <Route path="/register" element={<Register />}   />
      <Route path="/finishSignUp"  element={<FinishSignUp />}/>
    
      <Route path='/dashboard' element={<Dashboard />}>
      <Route index element={<MainDashboard />} />
      <Route path='products' element={<Products />} />
      <Route path='products/add' element={<AddProduct />} />
      <Route path='products/edit/:id' element={<EditProduct />} />
      </Route>
      
    </Routes>
</>
  );
};

export default App;
