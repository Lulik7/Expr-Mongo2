import express from 'express';
import { movieController } from '../controllers/MovieController.js';

export const movieRouter = express.Router();

// API endpoints
movieRouter.get('/imdb-less-than-tomatoes', movieController.getMoviesWithImdbLessThanTomatoes);
movieRouter.get('/russian-only', movieController.getMoviesInRussianOnly);
movieRouter.get('/action-comedy', movieController.getActionComedyMovies);
movieRouter.get('/top-awards', movieController.getTopAwardWinningMovies);
movieRouter.get('/grouped-by-rating-2010', movieController.getMoviesGroupedByImdbRating2010);
movieRouter.get('/stats', movieController.getStats);
