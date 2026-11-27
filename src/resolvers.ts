import fetch from "node-fetch";

const API_URL = process.env.API_URL;

if (!API_URL) {
  throw new Error(
    "API_URL is not set. Copy .env.example to .env.local and fill it in.",
  );
}

const resolvers = {
  Query: {
    async movies() {
      const response = await fetch(`${API_URL}/movies`);
      return response.json();
    },

    async movie(_: unknown, { id }: MovieQueryAttributes) {
      const response = await fetch(`${API_URL}/movies/${id}`);
      return response.json();
    },

    async featuredMovies() {
      const response = await fetch(`${API_URL}/movies?featured=true`);
      return response.json();
    },

    async moviesByGenre(_: unknown, { genre, limit }: MoviesByGenreAttributes) {
      const url = new URL(`${API_URL}/movies`);
      url.searchParams.append("genre", genre);

      if (limit) {
        url.searchParams.append("limit", String(limit));
      }

      const response = await fetch(url.toString());

      if (!response.ok) {
        throw new Error("Failed to fetch movies");
      }

      return response.json();
    },
  },
};

export default resolvers;
