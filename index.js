import express from 'express';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const app = express();
app.use(express.json());

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY)

async function testConnectionSupabase() {
    try {
        const {data, error} = await supabase.auth.getUser();
        if (error && !error.message.includes('Auth session missing')) {
            console.error('Error connecting to Supabase:', error.message);
            return false;
        }
        console.log('Successfully connected to Supabase');
        return true;
    } catch (err) {
        console.error('Unexpected error:', err.message);
        return false;
    }
}

app.get('/', (req, res) => {
    res.send('Hello, Supabase with Express!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, async () => {
    console.log(`Server is running on port ${PORT}`);
    await testConnectionSupabase();
});
