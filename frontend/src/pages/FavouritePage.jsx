import "../css/FAvourites.css"
import { useMovieContext } from "../contexts/MovieContexts"
import MovieCard from "../components/movieCard"


function Favourite(){

    const {favorites} = useMovieContext();

    if(favorites) {
        return (
        
            <div>
                <h2 className="favorites">Your Favorites</h2>
        <div className="movies-grid">
            
           {favorites.map((movie) => 
            (<MovieCard movie={movie} key={movie.id}/>))}
        </div>
        </div>)
    }

    return <div className="favorites-empty">
        <h2>No Favourite Movies yeet</h2>
        <p>Start adding movies to your favourite</p>
    </div>
}

export default Favourite