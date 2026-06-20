import { createContext, useState, useEffect } from "react"
import axios from "axios";
const userContext = createContext();
const Provider = ({ children }) => {
    const [user, setUser] = useState(null);
    useEffect(() => {
        if (!user) {
            axios.get('/profile')
                .then(response => setUser(response.data))
                .catch(err => console.error(err))
        }
    }, [])

    return (<userContext.Provider value={{ user, setUser }}>{children}</userContext.Provider>

    )
}


export default userContext
export { Provider }