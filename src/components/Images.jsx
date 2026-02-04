import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Images = () => {
  const [img, setimg] = useState([])
  const [pageindex, setpageindex] = useState(1)
  const [loading, setLoading] = useState(true)

  const handleclick = async () => {
    try {
      setLoading(true)
      const res = await axios.get(
        `https://picsum.photos/v2/list?page=${pageindex}&limit=12`
      )
      setimg(res.data)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    handleclick()
  }, [pageindex])

  return (
    <div className="text-white bg-black min-h-screen px-6 pb-28">
      
      {/* Header / Logo */}
      <h1 className="text-5xl text-center py-8 font-bold">
        Photo Gallery
      </h1>

      {/* ✅ Gallery Wrapper */}
      <div className="relative min-h-[400px]">
        
        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {!loading &&
            img.map((data, index) => (
              <div
                key={index}
                className="bg-gray-900 rounded-xl border border-white/30 overflow-hidden hover:scale-105 transition"
              >
                <a href={data.url} target="_blank" rel="noreferrer">
                  <img
                    src={data.download_url}
                    alt={data.author}
                    className="h-56 w-full object-cover"
                  />
                </a>

                <h5 className="text-center py-3 text-base font-semibold text-gray-200">
                  {data.author}
                </h5>
              </div>
            ))}
        </div>

        {/* ✅ CENTERED LOADING (ONLY GALLERY AREA) */}
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-lg">
            Loading...
          </div>
        )}
      </div>

      {/* ✅ Pagination ALWAYS VISIBLE */}
      <div className="fixed bottom-0 left-0 right-0 bg-black/90 backdrop-blur border-t border-white/20">
        <div className="flex justify-center items-center gap-6 py-4">
          <button
            disabled={pageindex === 1 || loading}
            onClick={() => setpageindex(pageindex - 1)}
            className="bg-gray-700 px-6 py-2 rounded hover:bg-gray-600 transition disabled:opacity-40"
          >
            Previous
          </button>

          <h4 className="text-lg">Page {pageindex}</h4>

          <button
            disabled={loading}
            onClick={() => setpageindex(pageindex + 1)}
            className="bg-gray-700 px-6 py-2 rounded hover:bg-gray-600 transition disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>

    </div>
  )
}

export default Images