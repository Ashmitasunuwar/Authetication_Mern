
import { useState } from 'react'
import axios from 'axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
function Login() {

    const [user, setUser] = useState({
        email: '',
        password: ''
    });
    const navigate = useNavigate();
    const handleUserLogin = async (e) => {
        e.preventDefault();
        const { email, password } = user;
        try {
            const response = await axios.post('/login', { email, password });
            console.log('login post response', response)
            toast.success(response.data.message);
            setUser({ email: "", password: "" });
            navigate('/dashboard');

        }
        catch (error) {
            console.log('error in login page ', error.response.data.message);
            toast.error(error.response.data.message)

        }

    }
    return (
        <div>
            <form onSubmit={handleUserLogin}>
                <label>Email</label>
                <input type='email' placeholder='Enter Email' onChange={(e) => setUser({ ...user, email: e.target.value })} />
                <label>Password</label>
                <input type='password' placeholder='Enter Password' onChange={(e) => setUser({ ...user, password: e.target.value })} />
                <button type='submit'>Login</button>
            </form>
        </div>
    )
}

export default Login