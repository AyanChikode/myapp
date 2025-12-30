import Home from './components/Home';
import Header from './components/Header';
import Footer from './components/Footer';
import Gallery from './components/Gallery';
import Style from './components/Style';
import About from './components/About';
import Contact from './components/Contact';
import State from './components/State';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import GetInputValue from './components/GetInputValue';
import StateTask from './components/tasks/StateTask';
import GetInputValue1 from './components/GetInputValue1';
import CrudOperation from './components/CrudOperation';
import Crud_Operation_Retry from './components/Crud_Operation_Retry';



function App() {

  return (
    <>
      <div>


        <BrowserRouter>
          <Header />
          <Routes>
            <Route path='/' element={<Home />}></Route>
            <Route path='/about' element={<About />} />
            <Route path='/gallery' element={<Gallery />} />
            <Route path='/style' element={<Style />} />
            <Route path='/contact' element={<Contact></Contact>} />
            <Route path='/state' element={<State/>}/>
            <Route path='/statetask' element={<StateTask/>}/>
            <Route path='/getValue' element={<GetInputValue/>}/>
            <Route path='/getValue1' element={<GetInputValue1/>}/>
            <Route path='/crud-Operator' element={<CrudOperation/>}/>
            <Route path='/crud-Operator-retry' element={<Crud_Operation_Retry/>}/>
          </Routes>
          <Footer />
        </BrowserRouter>
        {/* <StateTask/> */}



        {/* <Header />
        <Home />
        <About/>
        <Gallery />
        <Style />
        <Contact/> 
        <Footer /> */}



        
        {/* <Parent /> */}
        
      </div>
    </>
  )
}

export default App
