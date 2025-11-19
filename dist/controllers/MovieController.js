import { movieService } from "../services/MovieServiceImpl.js";
export class MovieController {
    constructor() {
        this.getMoviesWithImdbLessThanTomatoes = async (req, res) => {
            try {
                const movies = await movieService.getMoviesWithImdbLessThanTomatoes();
                res.json({
                    success: true,
                    count: movies.length,
                    data: movies
                });
            }
            catch (error) {
                console.error('Error in getMoviesWithImdbLessThanTomatoes:', error);
                res.status(500).json({
                    success: false,
                    error: 'Failed to fetch movies'
                });
            }
        };
        this.getMoviesInRussianOnly = async (req, res) => {
            try {
                const movies = await movieService.getMoviesInRussianOnly();
                res.json({
                    success: true,
                    count: movies.length,
                    data: movies
                });
            }
            catch (error) {
                console.error('Error in getMoviesInRussianOnly:', error);
                res.status(500).json({
                    success: false,
                    error: 'Failed to fetch Russian movies'
                });
            }
        };
        this.getActionComedyMovies = async (req, res) => {
            try {
                const movies = await movieService.getActionComedyMovies();
                res.json({
                    success: true,
                    count: movies.length,
                    data: movies
                });
            }
            catch (error) {
                console.error('Error in getActionComedyMovies:', error);
                res.status(500).json({
                    success: false,
                    error: 'Failed to fetch Action/Comedy movies'
                });
            }
        };
        this.getTopAwardWinningMovies = async (req, res) => {
            try {
                const movies = await movieService.getTopAwardWinningMovies();
                res.json({
                    success: true,
                    data: movies
                });
            }
            catch (error) {
                console.error('Error in getTopAwardWinningMovies:', error);
                res.status(500).json({
                    success: false,
                    error: 'Failed to fetch top award-winning movies'
                });
            }
        };
        this.getMoviesGroupedByImdbRating2010 = async (req, res) => {
            try {
                const groupedMovies = await movieService.getMoviesGroupedByImdbRating2010();
                res.json({
                    success: true,
                    count: groupedMovies.length,
                    data: groupedMovies
                });
            }
            catch (error) {
                console.error('Error in getMoviesGroupedByImdbRating2010:', error);
                res.status(500).json({
                    success: false,
                    error: 'Failed to fetch movies grouped by IMDB rating'
                });
            }
        };
        this.getStats = async (req, res) => {
            try {
                const totalMovies = await movieService.getMovieCount();
                res.json({
                    success: true,
                    data: {
                        totalMovies,
                        message: 'Movie query server is operational'
                    }
                });
            }
            catch (error) {
                console.error('Error in getStats:', error);
                res.status(500).json({
                    success: false,
                    error: 'Failed to get server stats'
                });
            }
        };
    }
}
export const movieController = new MovieController();
