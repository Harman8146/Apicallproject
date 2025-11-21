import axios from 'axios';
import React, { useEffect, useState } from 'react'

function Apps() {
    const [products, setProducts] = useState([])
    const [page, setPage] = useState(1)
    const limit = 8;

    const fetchProducts = async () => {
        try {
            const skip = (page - 1) * limit;

            const res = await axios.get(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`)
            setProducts(res.data.products);
        }
        catch {
            console.log("Error in API")
        }

    }

    useEffect(() => {
        fetchProducts()
    }, [page])


    const nextPage = () => setPage(page + 1);
    const prevPage = () => page > 1 && setPage(page - 1);

    return (
        <div className="bg-white min-h-screen">
            <h2 className='text-2xl font-bold mb-6 text-center mt-3'>Product Page List</h2>
            <div className="mx-auto max-w-7xl px-4 py-10">
                <h2 className="text-2xl font-bold mb-6">Products (Page {page})</h2>

                {/* PRODUCT GRID */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {products.map((product) => (
                        <div key={product.id} className="group border p-4 rounded-lg">
                            <img
                                src={product.images?.[0] || product.thumbnail}
                                alt={product.title}
                                className="w-full h-48 object-cover rounded"
                            />
                            <h3 className="mt-2 text-sm text-gray-700">{product.title}</h3>
                            <p className="text-lg font-bold">${product.price}</p>
                        </div>
                    ))}
                </div>


                <div className="flex justify-center gap-4 mt-6">
                    <button onClick={prevPage}
                        disabled={page === 1}
                        className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50">
                        prev
                    </button>

                    <span className="font-bold">Page{page}</span>

                    <button
                        onClick={nextPage}
                        className="px-4 py-2 bg-gray-300 rounded">Next</button>
                </div>
            </div>
        </div>
    )
}

export default Apps;