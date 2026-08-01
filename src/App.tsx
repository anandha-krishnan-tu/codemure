import './App.scss';
import {Routes, Route, BrowserRouter} from 'react-router-dom';
import Navbar from './components/navbar/Navbar';
import MainPage from './pages/mainPage/MainPage';
import Contact from './pages/contact/Contact';
import Footer from './components/footer/Footer';
import ErrorPage from './pages/errorPage/ErrorPage';
import PrivacyPolicy from './pages/privacyPolicy/PrivacyPolicy';
import TermsOfServices from './pages/termsOfServices/TermsOfServices';
import Portfolio from './pages/portfolio/Portfolio';
import CaseStudy from './pages/caseStudy/CaseStudy';
import Bottom from './components/bottom/Bottom';

function App() {
  return (
    <div className="app-container">
      <Navbar/>
      <BrowserRouter>
        <Routes>
          <Route
            path='/'
            element={<MainPage/>}
          />
          <Route
            path='/contact'
            element={<Contact/>}
          />
          <Route
            path='/privacy-policy'
            element={<PrivacyPolicy/>}
          />
          <Route
            path='/terms-of-services'
            element={<TermsOfServices/>}
          />
          <Route
            path='/portfolio'
            element={<Portfolio/>}
          />
          <Route
            path='/case-study'
            element={<CaseStudy/>}
          />
          <Route
            path='*'
            element={<ErrorPage/>}
          />
        </Routes>
      </BrowserRouter>
      <Bottom/>
      <Footer/>
    </div>
  )
}

export default App