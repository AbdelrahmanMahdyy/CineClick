const apiConfig = {
  baseUrl: "https://api.themoviedb.org/3/",
  apiKey: "a64a45cd266fd6a04c808df2c624e263",
  originalImage: (imgPath) => `https://image.tmdb.org/t/p/original/${imgPath}`,
  w500Image: (imgPath) => `https://image.tmdb.org/t/p/w500/${imgPath}`,
};

export default apiConfig;
