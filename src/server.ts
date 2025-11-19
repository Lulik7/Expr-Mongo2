import express from 'express';
import cors from 'cors';
import { connectToDatabase } from './config/mongoConfig.js';
import { movieRouter } from './routes/movieRouter.js';

const PORT = process.env.PORT || 3060;

export const launchServer = async () => {
    const app = express();

    // Middleware
    app.use(cors());
    app.use(express.json());

    // Connect to MongoDB
    await connectToDatabase();

    // Routes
    app.use('/api/movies', movieRouter);

    // Health check
    app.get('/health', (req, res) => {
        res.status(200).json({ status: 'OK', message: 'Server is running' });
    });

    // 404 handler
    app.use('*', (req, res) => {
        res.status(404).json({ error: 'Route not found' });
    });

    // Error handler
    app.use((error: any, req: any, res: any, next: any) => {
        console.error('Server error:', error);
        res.status(500).json({ error: 'Internal server error' });
    });

    app.listen(PORT, () => {
        console.log(`Movie Query Server running at http://localhost:${PORT}`);
    });
};
