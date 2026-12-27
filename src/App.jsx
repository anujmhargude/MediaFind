import Navbar from "./components/Navbar"
import HomePage from "./pages/HomePage"
import { Routes,Route } from "react-router-dom"
import CollectionPage from "./pages/CollectionPage"
import {ToastContainer, Zoom} from "react-toastify"

const App = () => {
  return (
    <div className='w[100%] min-h-screen text-white bg-gray-950 overflow-hidden'>
      <Navbar/>
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/collection" element={<CollectionPage/>}/>
      </Routes>
      <ToastContainer
        position="top-center"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Zoom}
        />
    </div>
  )
}

export default App