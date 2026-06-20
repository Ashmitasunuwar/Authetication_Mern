import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Dashboard from "./Pages/Dashboard";

import axios from 'axios';
import { Toaster } from 'react-hot-toast';

//Toaster component is used at top level of your app to display toast notifications
//You can call toast() function from anywhere in your app to show notifications

axios.defaults.baseURL = 'http://localhost:8000';
/*every axios request will be sent to this base url and
 you can also prepend any endpoint to this base url like axios.get('/register')*/

axios.defaults.withCredentials = true;

/*this will allow axios to send cookies or session id  along with requests
  to the backend server which is necessary for authentication*/


function App() {
  return (
    <>
      <NavBar />
      <Toaster position="top-center" toastOptions={{ duration: 2000 }} />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
        <Route path="/reference/book" element={<div>Book References Page</div>} />
        <Route path="/reference/article" element={<div>Article References Page</div>} />
        <Route path="/reference/video" element={<div>Video References Page</div>} />
        <Route path='/dashboard' element={<Dashboard />} />

      </Routes>
    </>
  );
}

export default App;
