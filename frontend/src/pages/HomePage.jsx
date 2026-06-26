import MovieCard from "../components/movieCard"
import { useState ,useEffect} from "react";
import { searchMovies, getPopularMovies } from "../services/api";
import "../css/Home.css"


function Home(){    
    
    // first const[first state variable, function to change that variable] = userState(intial value of state variable)
    //when function to change that variable is called ,state will remain same but entire componet is re run when the page isnt refresed
    const [searchQuery, setSearchQueary] = useState("");

    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadPopularMovies =async () =>{
            try{
                const popularMovies = await getPopularMovies();
                setMovies(popularMovies)
            }catch(err){
                console.log(err);
                setError("Falied to Load");
            }
            finally{
                setLoading(false)
            }
        }

        loadPopularMovies()
    }, []);


const handleSearch = async(e)=>{
    //prevents text from dissapearing when submit is clicked
    e.preventDefault()
   
    if(!searchQuery.trim()) return
    if(loading) return
    setLoading(true)
    try {
        const searchResults = await searchMovies(searchQuery)
        setMovies(searchResults)
        setError(null)
        
    } catch (error) {
        console.log(error)
        setError("Failed to search movies...")
        
    } finally{
        setLoading(false)
    }

    
};

    return <div className="home">

        <form onSubmit={handleSearch} className="search-form">
            <input type="text" 
            placeholder="Search for Movies..." 
            className="search-input" 
            //value = {initial state value}
            value={searchQuery} 
            //onchange = {(parameter) =>  function to change state variable(parameter.target.value)}
            onChange={(e)=>setSearchQueary(e.target.value)}>

            </input>
            <button type="submit" className="search-btn">Search</button>
        </form>
        
        {error && <div className="error-message">{error}</div>}

        

        {loading?(<div className="loading">LOADING...</div>):(<div className="movies-grid">
            
           {movies.map((movie) => 
            movie.title.toLowerCase().startsWith(searchQuery) && (<MovieCard movie={movie} key={movie.id}/>))}
        </div>)}
         
        
        

        
        
    </div>
    

}

/*
 {error && <div className="error-message">{error}</div>}

        {loading ? (<div className = "loading"></div>

        ) : (
         
        <div className="movies-grid">
            
           {movies.map((movie) => 
            movie.title.toLowerCase().startsWith(searchQuery) && (<MovieCard movie={movie} key={movie.id}/>))}
        </div>)
        }


*/

export default Home