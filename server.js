const http = require('http');

const server = http.createServer((req, res) => {

    console.log(`Incoming Request ${req.method} ${req.url}`);

    res.setHeader('Content-Type', 'text/plain');

    if (req.url === '/') {
        res.statusCode = 200;
        res.end(`
            Welcome to my Digital Business Card
            
            Name: Liberty Jnr
            Role: Software Developer
        `);
    }
    else if (req.url === '/about') {
        res.statusCode = 200;
        res.end(`
            About Me
            
            I'm a Computer Science Student passionate about Software development,
            Brand Designing and Media Expert

            I'm currently learning node.js to become a a full stack developer
        `)
    }
    else if (req.url === '/skill') {
        res.statusCode = 200;
        res.end(`
            My Skills
            
            HTML
            CSS
            JAVASCRIPT
            REACT
            GIT & GITHUB
        `)


    } else if (req.url === '/contact') {
        res.statusCode = 200;
        res.end(`
           Contact Me

           Email: libertyjnr1@gmail.com
        `)
    }

    else {
        res.statusCode = 404;
        res.end("404 - Page Not Found")
    }
});

const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})