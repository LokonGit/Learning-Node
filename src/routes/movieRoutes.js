import express from 'express';
const router = express.Router();

router.get ('/movies', (req, res) => {
    res.json({ movies: 'List of movies will be here.' });
});

router.put ('/movies', (req, res) => {
    res.json({ movies: 'Put request received.' });
});

router.post ('/movies', (req, res) => {
    res.json({ movies: 'Post request received.' });
});

router.delete ('/movies', (req, res) => {
    res.json({ movies: 'Delete request received.' });
});

export default router; 