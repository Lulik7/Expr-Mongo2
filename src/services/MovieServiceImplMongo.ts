import {Movie} from "../models/Movie.js";


export class MovieServiceImplMongo {
    
    // 1. Get movies having imdb rates less than tomatoes viewer rating
    async getMoviesWithImdbLessThanTomatoes(): Promise<any[]> {
        return await Movie.aggregate([
            {
                $match: {
                    $and: [
                        { 'imdb.rating': { $exists: true, $ne: null } },
                        { 'tomatoes.viewer.rating': { $exists: true, $ne: null } },
                        { $expr: { $lt: ['$imdb.rating', '$tomatoes.viewer.rating'] } }
                    ]
                }
            },
            {
                $project: {
                    title: 1,
                    year: 1,
                    'imdb.rating': 1,
                    'tomatoes.viewer.rating': 1,
                    difference: { $subtract: ['$tomatoes.viewer.rating', '$imdb.rating'] }
                }
            },
            { $sort: { difference: -1 } },
            { $limit: 50 } // Limit results for performance
        ]);
    }

    // 2. Get movies on only Russian language
    async getMoviesInRussianOnly(): Promise<any[]> {
        return await Movie.find({
            languages: 'Russian',
            $expr: { $eq: [{ $size: '$languages' }, 1] } // Only Russian, no other languages
        })
        .select('title year languages genres')
        .limit(50);
    }

    // 3. Get movies having "Action" and "Comedy" genres
    async getActionComedyMovies(): Promise<any[]> {
        return await Movie.find({
            genres: { $all: ['Action', 'Comedy'] }
        })
        .select('title year genres imdb.rating')
        .sort({ 'imdb.rating': -1 })
        .limit(50);
    }

    // 4. Get titles of two movies having maximal number of awards wins
    async getTopAwardWinningMovies(): Promise<any[]> {
        return await Movie.find({
            'awards.wins': { $exists: true, $gt: 0 }
        })
        .select('title awards.wins awards.nominations year')
        .sort({ 'awards.wins': -1 })
        .limit(2);
    }

    // 5. Group by imdb rating of movies released in 2010 with titles for each rating
    async getMoviesGroupedByImdbRating2010(): Promise<any[]> {
        return await Movie.aggregate([
            {
                $match: {
                    year: 2010,
                    'imdb.rating': { $exists: true, $ne: null }
                }
            },
            {
                $group: {
                    _id: '$imdb.rating',
                    count: { $sum: 1 },
                    titles: { $push: '$title' }
                }
            },
            {
                $project: {
                    imdbRating: '$_id',
                    movieCount: '$count',
                    titles: { $slice: ['$titles', 10] }, // Show first 10 titles per rating
                    _id: 0
                }
            },
            { $sort: { imdbRating: -1 } }
        ]);
    }

    // Bonus: Get movie count for statistics
    async getMovieCount(): Promise<number> {
        return await Movie.countDocuments();
    }
}

export const movieService = new MovieServiceImplMongo();
