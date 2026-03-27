import { Box } from "@chakra-ui/react"
import { Route, Routes } from "react-router-dom"
import { useColorModeValue } from './components/ui/color-mode'
import { Toaster } from './components/ui/toaster'

import Navbar from "./components/navbar.jsx"
import HomePage from "./pages/HomePage.jsx"
import CreatePage from "./pages/CreatePage.jsx"

function App() {

  const bg = useColorModeValue("gray.100", "gray.900")

  return (    
      <Box minH={"100vh"} bg={bg}>
        
        <Toaster/>
        <Navbar/>
        
        <Routes>
          <Route path="/" element={<HomePage/>}/>
          <Route path="/create" element={<CreatePage/>}/>
        </Routes>

      </Box>
  )
}

export default App
