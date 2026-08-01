import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { SiteShell } from './components/SiteShell'
import { Home } from './pages/Home'
import { Products } from './pages/Products'
import { Wishlist } from './pages/Wishlist'
import { Account } from './pages/Account'
import { Contact } from './pages/Contact'

function App() {
  return (
    <BrowserRouter>
      <SiteShell>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/account" element={<Account />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </SiteShell>
    </BrowserRouter>
  )
}

export default App
