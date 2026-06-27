import React, { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Home from './page/Home.jsx';
import Layout from './layout/Layout.jsx';
import Register from './page/auth/Register.jsx';
import Dashboard from './dashboard/dashboard.jsx';
import MainDashboard from './dashboard/MainDashboard.jsx';
import FinishSignUp from './page/auth/FinishSignUp.jsx';
import Products from './dashboard/pages/product/Product.jsx';
import AddProduct from './dashboard/pages/product/AddProduct.jsx';
import EditProduct from './dashboard/pages/product/UpdateProduct.jsx';
import Shop from './page/customers/Shop.jsx';
import Cart from './page/customers/Cart.jsx';
import Wishlist from './page/customers/Wishlist.jsx';
import ProductDetails from './page/customers/ProductDetails.jsx';
import NewArrivals from './page/customers/New-arrivals.jsx';
import Sale from './page/customers/Sale.jsx';
import Journal from './page/customers/Journal.jsx';
import Stores from './page/customers/Stores.jsx';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, db } from './firebase/firebase';
import { doc, getDoc } from 'firebase/firestore';
import Orders from './dashboard/pages/order/order.jsx';
import Collection from './dashboard/pages/order/collection.jsx';
import Revenue from './dashboard/pages/order/revenue.jsx';
import Analytics from './dashboard/pages/analytics.jsx';
import Profile from './dashboard/pages/profile.jsx';
import Account from './dashboard/pages/account.jsx';
import Customer from './dashboard/customer.jsx';
import Loyalty from './dashboard/loyalty.jsx';
import Checkout from './page/checkout.jsx';
import PaymentSuccess from './page/paymentSuccess.jsx';

const App = () => {
  const location = useLocation();
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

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

    useEffect(() => {
    AOS.init(
      {
        duration: 2000,
        easing: "ease",
        delay: 100,
        offset: 100,
      }
    );
    AOS.refresh();
  }, []);

  useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, async (user) => {
    setLoading(true);
    if (user) {
      // Get the document, but DON'T try to fix/update it here
      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setCurrentUser({ ...user, ...docSnap.data() });
      } else {
        setCurrentUser(user);
      }
    } else {
      setCurrentUser(null);
    }
    setLoading(false);
  });

  return () => unsubscribe();
}, []);

  return (
<>
    <Routes>
      <Route
        path="/"
        element={
          <Layout currentUser={currentUser}>
            <Home />
          </Layout>
        }
      />

      <Route path="/shop" element={ <Layout currentUser={currentUser} > <Shop /> </Layout> } />
      <Route path="/new-arrivals" element={<Layout currentUser={currentUser} > <NewArrivals /> </Layout>} />
      <Route path="/sale" element={<Layout currentUser={currentUser} > <Sale /> </Layout>} />
      <Route path="/journal" element={<Layout currentUser={currentUser} > <Journal /> </Layout>} />
      <Route path="/stores" element={<Layout currentUser={currentUser} > <Stores /> </Layout>} />
      <Route path="/cart" element={<Layout currentUser={currentUser} > <Cart /> </Layout>} />
      <Route path="/wishlist" element={<Layout currentUser={currentUser} > <Wishlist /> </Layout>} />
      <Route path="/product/:id" element={<Layout currentUser={currentUser} > <ProductDetails /> </Layout>} />
      <Route path="/checkout" element={<Layout currentUser={currentUser} > <Checkout /> </Layout>} />
      <Route path="/payment-success" element={<Layout currentUser={currentUser} > <PaymentSuccess /> </Layout>} />


      <Route path="/register" element={<Register />}   />
      <Route path="/finishSignUp"  element={<FinishSignUp />}/>
    
      <Route path='/dashboard' element={<Dashboard  currentUser={currentUser} />}>
      <Route index element={<MainDashboard currentUser={currentUser} />} />
      <Route path='analytics' element={<Analytics currentUser={currentUser} />} />
      <Route path='products' element={<Products currentUser={currentUser} />} />
      <Route path='products/add' element={<AddProduct />} />
      <Route path='products/edit/:id' element={<EditProduct />} />
      <Route path='orders' element={<Orders currentUser={currentUser}/>} />
      <Route path='collections' element={<Collection />} />
      <Route path='revenue' element={<Revenue />} />
      <Route path='profile' element={<Profile currentUser={currentUser} />} />
      <Route path='account' element={<Account currentUser={currentUser} setCurrentUser={setCurrentUser} />} />
      <Route path='customers' element={<Customer />} />
      <Route path='loyalty' element={<Loyalty />} />

      </Route>
      
    </Routes>
</>
  );
};

export default App;
