import {Movie} from "../models/Movie.js";


export class MovieService {

    // 1. Movies where IMDB rating < Tomatoes rating
    async getMoviesWithImdbLessThanTomatoes(): Promise<any[]> {
        const movies = await Movie.find().limit(100);

        return movies
            .filter(movie =>
                movie.imdb?.rating &&
                movie.tomatoes?.viewer?.rating &&
                movie.imdb.rating < movie.tomatoes.viewer.rating
            )
            .map(movie => ({
                title: movie.title,
                imdb: movie.imdb.rating,
                tomatoes: movie.tomatoes.viewer.rating
            }));
    }

    // 2. Russian language movies
    async getMoviesInRussianOnly(): Promise<any[]> {
        return await Movie.find({
            languages: 'Russian'
        })
            .select('title year languages')
            .limit(50);
    }

    // 3. Action or Comedy movies
    async getActionComedyMovies(): Promise<any[]> {
        return await Movie.find({
            genres: { $in: ['Action', 'Comedy'] }
        })
            .select('title year genres')
            .limit(50);
    }

    // 4. Movies with most awards
    async getTopAwardWinningMovies(): Promise<any[]> {
        return await Movie.find({
            'awards.wins': { $gt: 0 }
        })
            .select('title awards.wins')
            .sort({ 'awards.wins': -1 })
            .limit(5);
    }

    // 5. Movies from 2010 grouped by rating (simple version)
    async getMoviesGroupedByImdbRating2010(): Promise<any[]> {
        const movies = await Movie.find({
            year: 2010
        })
            .select('title imdb.rating')
            .limit(100);

        // Simple grouping in JavaScript
        const groups: any = {};

        movies.forEach(movie => {
            if (movie.imdb?.rating) {
                const rating = Math.floor(movie.imdb.rating); // Group by whole numbers
                if (!groups[rating]) {
                    groups[rating] = [];
                }
                groups[rating].push(movie.title);
            }
        });

        return Object.entries(groups).map(([rating, titles]) => ({
            rating: parseInt(rating),
            titles: (titles as string[]).slice(0, 3) // Show 3 titles max
        }));
    }

    // Get movie count for statistics
    async getMovieCount(): Promise<number> {
        return await Movie.countDocuments();
    }
}

export const movieService = new MovieService();
