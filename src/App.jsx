import "./App.css"
import {createBrowserRouter, RouterProvider} from "react-router-dom"
import { About } from "./Pages/About"
import { Contact } from "./Pages/Contact"
import { Country } from "./Pages/Country"
import { CountryDetails } from "./Pages/CountryDetails"
import {Home} from "./Pages/Home"
import { AppLayout } from "./components/Layout/AppLayout"
import { ErrorPage } from "./Pages/ErrorPage"


const router = createBrowserRouter([
  {
    path:"/",
    element:<AppLayout/>,
    errorElement: <ErrorPage/>,
    children:[
    {
      path:"/",
      element:<Home />
    },
    {
      path:"about",
      element:<About />
    },
    {
      path:"country",
      element:<Country />
    },
    {
      path:"country/:name",
      element:<CountryDetails />
    },
    {
      path:"contact",
      element:<Contact />
    },]
  },

])

const App = () => {
    return <RouterProvider router={router}></RouterProvider>
}

export default App;