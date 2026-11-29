import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import SustainabilityLayout from './layouts/SustainabilityLayout';

import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Modiweek from './pages/Modiweek';
import SustainabilityPage from './pages/SustainabilityPage';
import Register from './pages/Register';
import Login from './pages/Login';
import Wishlist from './pages/Wishlist';
import Cart from './pages/Cart';
import Search from './pages/Search';
import InfoPage from './pages/InfoPage';
import NotFound from './pages/NotFound';

import { INFO_PAGES, SUSTAINABILITY_PAGES } from './routes/paths';

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />

        <Route path="shop" element={<Shop />} />
        <Route path="shop/:category" element={<Shop />} />

        <Route path="new-in" element={<Shop tag="new-in" />} />
        <Route path="new-in/:category" element={<Shop tag="new-in" />} />
        <Route path="plus-size" element={<Shop tag="plus-size" />} />
        <Route path="plus-size/:category" element={<Shop tag="plus-size" />} />

        <Route path="modiweek" element={<Modiweek />} />

        <Route path="product/:id" element={<ProductDetail />} />

        <Route path="sustainability" element={<SustainabilityLayout />}>
          <Route index element={<Navigate to="mission" replace />} />
          {SUSTAINABILITY_PAGES.map((p) => (
            <Route key={p.slug} path={p.slug} element={<SustainabilityPage topic={p.slug} />} />
          ))}
        </Route>

        <Route path="register" element={<Register />} />
        <Route path="login" element={<Login />} />

        <Route path="wishlist" element={<Wishlist />} />
        <Route path="cart" element={<Cart />} />
        <Route path="search" element={<Search />} />

        {INFO_PAGES.map((p) => (
          <Route key={p.path} path={p.path} element={<InfoPage title={p.title} />} />
        ))}

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;