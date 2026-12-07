
import {Header} from './features/landing/components/Header'
import {Main} from './features/landing/components/Main'
import {Footer} from './features/landing/components/Footer'

import {BrowserRouter, Routes, Route} from 'react-router-dom'
import {Login} from './features/auth/components/Login'
import {Form} from './features/auth/components/Form'
import Profile from './features/landing/components/Props'
import {Rickandmorty} from './features/landing/components/Rickandmorty'
import {Record} from './features/landing/components/Record'
function App() {
 
  return (
    <>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Header></Header>
        <Routes>
        <Route path='/' element={<Main> </Main>}></Route>
        <Route path='/login' element={<Login></Login>}></Route>
        <Route path='/form' element={<Form></Form>}></Route>
        <Route path='/Props' element={<Profile></Profile>}></Route>
        <Route path='/randm' element={<Rickandmorty> </Rickandmorty>}>  </Route>
        <Route path='/record' element={<Record></Record>}></Route>
       </Routes> 
      <Footer></Footer>
    </BrowserRouter>
    </>
  )
}

export default App