import './App.css'

import { 
  Header, 
  Footer,
} from './components'

import { 
  AboutUsPage, 
  CatalogPage, 
  CardPage,
  HomePage 
} from './pages/index.js'

import { 
  Routes, 
  Route 
} from 'react-router'

export const App = () => {
  return (
    <>
      <Header />
        <Routes>
          <Route path='/' element={<HomePage/>} />
          <Route path='/about' element={<AboutUsPage/>} />
          <Route path='/catalog' element={<CatalogPage/>} />
          <Route path='/catalog/:id' element={<CardPage/>} />
        </Routes>
      <Footer />
    </>
  )
}