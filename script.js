async function searchMovie() {

    const movieName = document
        .getElementById("movieInput")
        .value
        .trim();

    const apiKey = "13e67843";

    const url = `https://www.omdbapi.com/?t=${movieName}&apikey=${apiKey}`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        console.log(data);

        const result = document.getElementById("result");

        if (data.Response === "True") {

            result.innerHTML = `
                <h2>${data.Title}</h2>
                <img src="${data.Poster}" alt="Poster">

                <p><strong>Year:</strong> ${data.Year}</p>
                <p><strong>Genre:</strong> ${data.Genre}</p>
                <p><strong>IMDb Rating:</strong> ${data.imdbRating}</p>
                <p><strong>Plot:</strong> ${data.Plot}</p>
            `;

        } else {

            result.innerHTML = `
                <h2>${data.Error}</h2>
            `;

        }

    } catch (error) {

        console.error(error);

        document.getElementById("result").innerHTML =
            "<h2>Error fetching movie data</h2>";
    }
}