import { useState } from 'react'
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

function Register() {

    const [user, setUser] = useState({
        username: '',
        email: '',
        password: ''
    });
    // const [msg, setMsg] = useState('');
    const navigate = useNavigate();

    const handleNameChange = (e) => {
        setUser({ ...user, username: e.target.value })
    }

    const registerUser = async (e) => {
        e.preventDefault();
        console.log('register clicked!', user)

        const { username, email, password } = user; //destructuring 👉 Pulls out values from your user state object.
        try {
            const response = await axios.post('/register', { username, email, password })
            console.log('response data from register api', response.data);
            console.log(response.data.message)
            toast.success(response.data.message);
            setUser({ username: '', email: '', password: '' })
            navigate('/login');

        }

        catch (error) {
            toast.error(error.response.data.message)
        }



    }


    return (
        <div>
            <form onSubmit={registerUser}>
                <label>UserName</label>
                <input type='text' placeholder='Enter UserName' value={user.username}
                    onChange={handleNameChange} />
                <label>Email</label>
                <input type='email' placeholder='Enter Email' value={user.email} onChange={(e) => setUser({ ...user, email: e.target.value })} />
                <label>Password</label>
                <input type='password' placeholder='Enter Password' value={user.password} onChange={(e) => setUser({ ...user, password: e.target.value })} />
                <button type='submit'>Register</button>
            </form>
        </div>
    )
}

export default Register