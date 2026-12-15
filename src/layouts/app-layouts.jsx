import { Outlet } from "react-router-dom"
import Header from '@/components/header'

const AppLayout = () =>{
    return <div>
        <main className="min-h-screen container">
            <Header />
            <Outlet />
        </main>
        <div className="p-10 text-center bg-gray-800 text-white mt-10">
            made with 💖 by Manas Bhardwaj
        </div>
    </div>
}

export default AppLayout