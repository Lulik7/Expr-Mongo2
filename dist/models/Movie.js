import mongoose, { Schema } from 'mongoose';
const MovieSchema = new Schema({
    title: { type: String, required: true },
    year: { type: Number },
    genres: [{ type: String }],
    languages: [{ type: String }],
    imdb: {
        rating: { type: Number },
        votes: { type: Number }
    },
    tomatoes: {
        viewer: {
            rating: { type: Number },
            numReviews: { type: Number }
        }
    },
    awards: {
        wins: { type: Number, default: 0 },
        nominations: { type: Number, default: 0 },
        text: { type: String }
    }
}, {
    collection: 'movies' // Specify the collection name in mflix
});
export const Movie = mongoose.model('Movie', MovieSchema);
