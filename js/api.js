// fe1961430409c81fa317a884f1a83a87

const ACCESS_TOKEN =
  "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmZTE5NjE0MzA0MDljODFmYTMxN2E4ODRmMWE4M2E4NyIsIm5iZiI6MTc5ODM4NzgwOC4xNjk5OTk4LCJzdWIiOiI2YjMxMzg2MGI1ODliYjQ4YmRkYzU4ODMiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.XpzLQ7LBv5jwp8gthgd09MdBY1Og_T4SSCtlukceyj0";

const BASE_URL = "https://api.themoviedb.org/3";

async function fetchData(endpoint) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      Authorization: `Bearer ${ACCESS_TOKEN}`,
      accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  return response.json();
}

export async function getPopularMovies() {
  return fetchData("/movie/popular");
}

export async function getGenres() {
  return fetchData("/genre/movie/list");
}
