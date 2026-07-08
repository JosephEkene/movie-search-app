import "../css/Favorites.css"
import { useMovieContext } from "../contexts/MovieContext"
import MovieCard from "../components/MovieCard"

function Favorite () {
    const {favorites} = useMovieContext();

    if (favorites) {
        return (
            <>
                <div className="favorites"> 
                    <h2>Your Favorites</h2>
                </div>
       <div className="movies-grid">
                    {favorites.map((movie) => (
                        <MovieCard movie={movie} key = {movie.id} />
                    )
                )}
                </div>
                </>
        )
    }

    return <div className="favorites-empty">
        <h2>No favorite MOvies Yet</h2>
        <p>Start adding movies to your favorites and the will appear</p>

    </div>
}

export default Favorite