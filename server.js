const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.status(200).json({
        name: 'Liberty Jnr',
        role: 'Software Developer'
    });
});

app.get('/time', (req, res) => {
    const currentTime = new Date();

    res.status(200).json({
        time: currentTime.toISOString()
    });
});

app.get('/about', (req, res) => {
    res.status(200).json({
        bio: 'Computer Science student passionate about software development, brand design, and media.'
    });
});

app.get('/skills', (req, res) => {
    res.status(200).json({
        skills: [
            'HTML',
            'CSS',
            'JavaScript',
            'React',
            'Node.js',
            'Git & GitHub'
        ]
    });
});

app.get('/contact', (req, res) => {
    res.status(200).json({
        email: 'libertyjnr1@gmail.com',
        github: 'https://github.com/libertyjnr1',
        linkedin: 'https://www.linkedin.com/in/onyekachi-peter/',
        X: 'https://x.com/libertyjnr18'
    });
});

app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

app.listen(3000, () => console.log('server is running on http://localhost:3000'));





