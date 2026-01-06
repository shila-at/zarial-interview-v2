import { ToastContainer } from "react-toastify"
import { List } from "./container"
import { BrowserRouter } from 'react-router-dom'

function App() {

  return (
    <div>
      <BrowserRouter>
        <ToastContainer />
        <List />
      </BrowserRouter>
    </div>
  )
}

export default App
