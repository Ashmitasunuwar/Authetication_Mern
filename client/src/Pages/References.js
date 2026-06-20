import { Link } from "react-router-dom";
import { useState } from "react";

function References() {
    const [open, setOpen] = useState(false);

    return (
        <div>
            <button onClick={() => setOpen(!open)}>References ▼</button>

            {open && (
                <ul>
                    <li><Link to="/reference/book">Books</Link></li>
                    <li><Link to="/reference/article">Articles</Link></li>
                    <li><Link to="/reference/video">Videos</Link></li>
                </ul>
            )}
        </div>
    );
}


export default References