import express from 'express';
import morgan from 'morgan';

const app = express();

app.use(morgan("dev"));
app.use(express.json());

app.get('/test', (req, res) => {
    res.send("Test route works correctly!");
});

export default app;

