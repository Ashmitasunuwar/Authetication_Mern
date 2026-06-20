import { useContext } from 'react'
import userContext from '../context/userContext'




function Dashboard() {
    const { user } = useContext(userContext)
    return (
        <div><h1>
            Dashboard</h1>

            {!!user && (<h2>Hi {user.username}!</h2>)}

        </div>
    )
}

export default Dashboard