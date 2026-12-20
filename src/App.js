import "./App.css";
import Header from "./components/Header";
import MovieList from "./components/MovieList";
import FeedbackList from "./components/FeedbackList";

const cinemaData = {
  name: "Park Cinema",
  address: "Baku, Flame Towers",
  rating: 4.7,
  films: [
    {
      name: "Interstellar",
      genre: "Sci-Fi",
      rejissor: "Christopher Nolan",
      imdb: 8.7,
      finance: 701,
      description: "A team of explorers travel through a wormhole in space to save humanity.",
      img: "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg",
    },
    {
      name: "Inception",
      genre: "Action",
      rejissor: "Christopher Nolan",
      imdb: 8.8,
      finance: 836,
      description: "A thief steals corporate secrets through dream-sharing technology.",
      img: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg",
    },
    {
      name: "The Twilight Saga",
      genre: "Fantasy",
      rejissor: "Catherine Hardwicke",
      imdb: 5.3,
      finance: 407,
      description: "A teenage girl risks everything when she falls in love with a vampire.",
      img: "https://m.media-amazon.com/images/M/MV5BMTQ2NzUxMTAxN15BMl5BanBnXkFtZTcwMzEyMTIwMg@@._V1_.jpg",
    },
  ],
  feedbacks: [
    { id: 1, username: "Aysel", comment: "Clean halls and amazing screen quality." },
    { id: 2, username: "Murad", comment: "Popcorn is always fresh, loved the atmosphere." },
    { id: 3, username: "Leman", comment: "Great place to spend time with friends." },
  ],
};

function App() {
  return (
    <div className="main-container">
      <Header
        title={cinemaData.name}
        location={cinemaData.address}
        score={cinemaData.rating}
      />
      <MovieList films={cinemaData.films} />
      <FeedbackList items={cinemaData.feedbacks} />
    </div>
  );
}

export default App;