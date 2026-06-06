const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const User = require('./models/User');

const app = express();

app.use(express.json());
app.use(cors());

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/jwtDB')
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log(err));


// REGISTER API
app.post('/register', async (req, res) => {

    try {

        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: 'Email Already Exists'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            name,
            email,
            password: hashedPassword
        });

        await user.save();

        res.status(201).json({
            message: 'Registration Successful'
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// LOGIN API
app.post('/login', async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: 'User Not Found'
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(400).json({
                message: 'Invalid Password'
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                email: user.email
            },
            'secretkey',
            {
                expiresIn: '1h'
            }
        );

        res.status(200).json({
            message: 'Login Successful',
            token
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

app.get('/', (req, res) => {
    res.send('JWT Server Running Successfully');
});

// Start Server
app.listen(3000, () => {
    console.log('Server Running On Port 3000');
});

