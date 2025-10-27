NavBar.jsx


import { Link } from 'react-router-dom'


export default function Navbar(){
    return (
        <header className="bg-white shadow">
            <nav className="container mx-auto px-4 py-3 flex items-center justify-between">
            <Link to="/" className="text-xl font-bold">Sanluis AutoShop</Link>
            <div className="space-x-4">
                <Link to="/browse" className="hover:text-blue-600">Browse</Link>
                <Link to="/sell" className="hover:text-blue-600">Sell</Link>
                <Link to="/profile" className="hover:text-blue-600">Profile</Link>
            </div>
            </nav>
        </header>
    )
}