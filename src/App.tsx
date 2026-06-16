import { RouterProvider } from 'react-router-dom'

import './styles/index.css'
import router from './routes'
import Header from './components/Header'

function App() {

  return (
    <>
      <Header />
      <RouterProvider router={router} />
    </>
  )
}

export default App
