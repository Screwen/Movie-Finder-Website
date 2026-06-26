import './css/app.css'
import {Routes, Route} from "react-router-dom"
import Favourite from './pages/FavouritePage'
import NavBar from './components/NAvBAr'
import {MovieProvider} from "./contexts/MovieContexts"
import Home from './pages/HomePage'

//npm run dev      in frontend
function App() {

  return (
    <>
    
  <MovieProvider>
    <NavBar/> 
     <main className="main-content">
       <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/favourites" element={<Favourite/>}/>
       </Routes>
     </main>
  </MovieProvider>
    
    </>
  )
  
}

function Text({display}){
  return (
     <div><p>{display}</p></div>
  )
}

export default App
