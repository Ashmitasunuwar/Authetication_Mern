import { Link } from 'react-router-dom'
import { useState } from 'react'

function NavBar() {
    const [open, setOpen] = useState(false);
    return (
        <>
            <nav>
                <Link to='/'>Home</Link>
                <Link to='/register'>Register</Link>
                <Link to='/login'>Login</Link>
                <div>
                    <button
                        onClick={() => setOpen(!open)}>
                        References ▼
                    </button>
                    {open && (
                        <ul>
                            <li><Link to="/reference/book">Books</Link></li>
                            <li><Link to="/reference/article">Articles</Link></li>
                            <li><Link to="/reference/video">Videos</Link></li>
                        </ul>)}
                </div>


            </nav>

        </>
    )
}

export default NavBar