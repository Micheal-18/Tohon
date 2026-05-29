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
import Shop from './page/customers/Shop.jsx';
import Cart from './page/customers/Cart.jsx';
import Wishlist from './page/customers/Wishlist.jsx';
import ProductDetails from './page/customers/ProductDetails.jsx';
import NewArrivals from './page/customers/New-arrivals.jsx';
import Sale from './page/customers/Sale.jsx';
import Journal from './page/customers/Journal.jsx';
import Stores from './page/customers/Stores.jsx';

const App = () => {
  const location = useLocation();

  useEffect(() => {
    const titles = {
      '/': '711 Tohon',
      '/cart': 'Cart. 711 Tohon',
      '/wishlist': 'Wishlist. 711 Tohon',
      '/shop': 'Shop. 711 Tohon',
      '/new-arrivals': 'New Arrivals. 711 Tohon',
      '/sale': 'Sale. 711 Tohon',
      '/journal': 'Journal. 711 Tohon',
      '/stores': 'Stores. 711 Tohon',
      '/product/:id': 'Product Details. 711 Tohon',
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

      <Route path="/shop" element={ <Layout> <Shop /> </Layout> } />
<Route path="/new-arrivals" element={<Layout> <NewArrivals /> </Layout>} />
<Route path="/sale" element={<Layout> <Sale /> </Layout>} />
<Route path="/journal" element={<Layout> <Journal /> </Layout>} />
<Route path="/stores" element={<Layout> <Stores /> </Layout>} />
<Route path="/cart" element={<Layout> <Cart /> </Layout>} />
<Route path="/wishlist" element={<Layout> <Wishlist /> </Layout>} />
<Route path="/product/:id" element={<Layout> <ProductDetails /> </Layout>} />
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
