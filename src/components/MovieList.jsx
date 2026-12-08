import { useState } from "react"
import { useEffect } from "react"

function MovieList(){
    const [movies,setMovies] = useState([])
    const [specificMovie,setSpecificMovie] = useState(null)
    const [error,setError] = useState('')
    const [loading,setLoading] = useState(true)
    
    const [search,setSearch] = useState('')
    const [dropdown,setDropdown] = useState('All')
    const filteredMovies = movies.filter((mov)=>{
        const searchMovie = mov.name.toLowerCase().includes(search.toLowerCase())
        const dropMovie = dropdown === 'All' || mov.genres.includes(dropdown)
        return searchMovie && dropMovie
    })

    useEffect(()=>{
        async function fetchMovies() {
            try{
                const response = await fetch('https://api.tvmaze.com/shows')
                if(!response.ok){
                    throw new Error('Could not fetch movies')
                }
                const data = await response.json()
                setMovies(data)
            }catch(error){
                setError(error.message)
            }
            finally{
                setLoading(false)
            }
        }
        fetchMovies()
    },[])

    async function fetchSpecific(id) {
        alert('Scroll to bottom to view details')
        try{
        const response = await fetch(`https://api.tvmaze.com/shows/${id}`)
        if(!response.ok){
            throw new Error('Couldnt fetch movie')
        }
        const data = await response.json()
        setSpecificMovie(data)
    }catch(error){
        setError(error.message)
    }
    }

    return(
        <div className="App">
        <div className="container py-4">
            <div>
                <h2 className="fw-bold text-center mt-4 mb-5 text-white">Explore Movies</h2>
            </div>

            {loading && <p>Loading movies...</p>}
            {error && <p className="text-danger">{error}</p>}

            <div className="row g-4">
                <input type="text"
                value={search}
                placeholder="Search movie..."
                onChange={(event)=>setSearch(event.target.value)}
                className="form-control mb-3" 
                />

                <form className="mb-3">
                    <select value={dropdown} className="form-select" onChange={(event)=>setDropdown(event.target.value)}>
                        <option value="All">All</option>
                        <option value="Drama">Drama</option>
                        <option value="Comedy">Comedy</option>
                        <option value="Action">Action</option>
                        <option value="Romance">Romance</option>
                        <option value="Science-Fiction">Science Fiction</option>
                    </select>
                </form>

                <div className="row g-4">
                    {filteredMovies.map((mov)=>(
                        <div className="col-12 col-sm-6 col-md-6">
                            <div className="card h-100 shadow-sm p-2 movie-card text-white">
                                <img src={mov.image?.medium} alt={mov.name} className="card-img-top movie-image"/>
                                <h5 className="mt-4 fw-bold">{mov.name}</h5>
                                <h6>Genre: {mov.genres.join(' ') || 'Not Available'}</h6>
                                <h6>Rating: {mov.rating.average || 'Not Available'}</h6>
                                <h6>Language: {mov.language}</h6>
                                <button className="btn btn-outline-primary mt-3 mb-3" onClick={()=>fetchSpecific(mov.id)}>View Details</button>
                            </div>
                        </div>
                    ))}
                </div>
                {specificMovie && (
                    <div className="card h-100 shadow-sm p-2 movie-card text-white">
                        <img src={specificMovie.image?.medium} alt={specificMovie.name} className="card-img-top movie-image"/>
                        <h5 className="mt-4 fw-bold">{specificMovie.name}</h5>
                        <h6>Genre: {specificMovie.genres.join(' ') || 'Not Available'}</h6>
                        <h6>Rating: {specificMovie.rating.average || 'Not Available'}</h6>
                        <h6>Language: {specificMovie.language}</h6>
                        <p>Website: {specificMovie.officialSite || 'Not Available'}</p>
                        <button className="btn btn-outline-primary mt-3 mb-3" onClick={()=>setSpecificMovie(null)}>Go Back</button>
                    </div>
                )}
            </div>
        </div>
        </div>
    )
}
export default MovieList