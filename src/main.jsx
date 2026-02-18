import { createRoot } from 'react-dom/client'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { store } from './store.js'
import { Provider } from 'react-redux'
import AllTodos from './pages/AllTodos.jsx'
import CompletedTodos from './pages/CompletedTodos.jsx'
import PendingTodos from './pages/PendingTodos.jsx'



const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
  },
  {
    path: "/all",
    element: <AllTodos/>
  },
  {
    path: "/completed",
    element: <CompletedTodos/>
  },
  {
    path: "/pending",
    element: <PendingTodos/>
  }
])


createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <RouterProvider router={router}/>
  </Provider>,
)
