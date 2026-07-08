import MovieCard from "../components/MovieCard"
import {useState, useEffect} from "react"
import "../css/Home.css"
import {searchMovies, getPopularMovies} from "../services/API"



function Home () {

    const [searchQuery, setsearchQuery] = useState("")
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(()=> {
         const loadPopularMovies = async () => {
            try {
                const popularMovies = await getPopularMovies()
                setMovies(popularMovies)
            } catch (err) {
                setError("Failed to load")
                console.log(err)
            }
            finally {setLoading(false)}
         }

         loadPopularMovies()
    }, [])
       



            const Handlesearch = async (e) => {
                
                

                        e.preventDefault();
                if (!searchQuery.trim()) return
                if (loading) return
                setLoading(true)
                try {
                        const searchResults = await searchMovies(searchQuery)
                        setMovies(searchResults)
                        setError(null)
                } catch (err) {
                    setError("failed to search movies ...")
                } finally {
                    setLoading(false)
                }
                
                
            };

    return (
        <div className = "Home">

            <form onSubmit ={Handlesearch} className= "search-form">
                <input type = "text" 
                placeholder="Search for ogbonge movie" 
                className="search-input"
                onChange ={(e)=> setsearchQuery(e.target.value)}
                ></input>
                <button type="submit" className="search-button">Search</button>
            </form>
                
                
                {error && <div className="error-message">{error}</div>}
                
                {loading ? (<div className="loading">loading ...</div>) : (
                    
                    <div className="movies-grid">
                    {movies.map((movie) => (
                        <MovieCard movie={movie} key = {movie.id} />
                    )
                )}
                </div>
            )}
                


        </div>
    )
}

export default Home