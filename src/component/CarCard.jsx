import { Link } from 'react-router-dom'


export default function CarCard({car}){
    return (
        <div className="border rounded p-3 bg-white">
            <img src={car.images?.[0] || 'https://via.placeholder.com/400x250'} alt={car.title} className="w-full h-40 object-cover rounded" />
            <h3 className="mt-2 font-semibold">{car.make} {car.model}</h3>
            <p className="text-sm text-gray-600">Year: {car.year} • KES {car.price}</p>
            <div className="mt-2 flex justify-between">
                <Link to={`/car/${car._id}`} className="text-blue-600">View</Link>
            </div>
        </div>
    )
}