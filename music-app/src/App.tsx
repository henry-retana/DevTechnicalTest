import { useState } from 'react'
import './App.css'

const APIURL = "https://www.theaudiodb.com/api/v1/json/661239";

type Artist = {
  idArtist: string;
  strArtist: string;
  strArtistThumb?: string;
  strGenre?: string;
  strCountry?: string;
};

type Album = {
  idAlbum: string;
  strAlbum: string;
  intYearReleased?: string;
  strAlbumThumb?: string;
};

function App() {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [artists, setArtists] = useState<Artist[]>([]);
  const [selectedArtist, setSelectedArtist] = useState<Artist | null>(null);
  const [albums, setAlbums] = useState<Album[]>([]);

  const notFound = !loading && artists.length === 0 && !error;

  const handleSearch = async () => {
    if (!search.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${APIURL}/search.php?s=${search}`);

      if (!response.ok) throw new Error("Search failed");

      const data = await response.json();
      const result = data.artists || [];

      setArtists(result);
      setSelectedArtist(null);
      setAlbums([]);
    } catch (err) {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleSelection = async (artist: Artist) => {
    setSelectedArtist(artist);
    setAlbums([]);

    try {
      const response = await fetch(`${APIURL}/album.php?i=${artist.idArtist}`)

      if (!response.ok) throw new Error("Album fetch failed");

      const data = await response.json();
      setAlbums(data.album || []);
      setError(null);
    } catch {
      setError("Failed to load albums");
    }
  }

  return (
    <div>
      <h1>Artists</h1>
      <input placeholder='Search Artists' value={search} onChange={(e) => setSearch(e.target.value)} />
      < button onClick={handleSearch}>Search</button>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {
        notFound && (
          <p style={{ color: "#666", marginTop: "10px" }}>No artist found</p>
        )
      }
      <div style={{ marginTop: "15px" }}>
        {artists.map((ar) => (
          <div
            key={ar.idArtist}
            onClick={() => handleSelection(ar)}
            style={{
              padding: "10px",
              borderBottom: "1px solid #eee",
              cursor: "pointer"
            }}
          >
            <strong>{ar.strArtist}</strong>
          </div>
        ))}
      </div>

      {selectedArtist && (
        <div>
          <h2>{selectedArtist.strArtist}</h2>
          {selectedArtist.strArtistThumb && (
            <img src={selectedArtist.strArtistThumb} alt={selectedArtist.strArtist} width={200} />
          )}
          <p>Genre: {selectedArtist.strGenre}</p>
          <p>Country: {selectedArtist.strCountry}</p>

          <h3>Albums</h3>
          <table border={1} cellPadding={8} >
            <thead>
              <tr>
                <th>Cover</th>
                <th>Album</th>
                <th>Year</th>
              </tr>
            </thead>
            <tbody>
              {albums.map((album) => (
                <tr key={album.idAlbum}>
                  <td>
                    {album.strAlbumThumb && (
                      <img
                        src={album.strAlbumThumb}
                        alt={album.strAlbum}
                        width={60}
                      />
                    )}
                  </td>
                  <td>{album.strAlbum}</td>
                  <td>{album.intYearReleased}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <button onClick={() => setSelectedArtist(null)}>Back</button>
        </div>
      )}
    </div>
  )
}

export default App
