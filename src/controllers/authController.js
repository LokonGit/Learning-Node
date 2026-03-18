import { prisma } from '../config/db.js';
import bcrypt from 'bcryptjs';
import generateToken from '../utils/generateToken.js';

const register = async (req, res) => {
    const { name, email, password } = req.body;

    // Check if user already exists
    const userExists = await prisma.user.findUnique({
        where: { email: email },
    });

    if (userExists) {
        return res.status(400).json({ error: 'User already exists' });
    }

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new user
    const user = await prisma.user.create({
        data: {
            name: name,
            email: email,
            password: hashedPassword
        }
    });

    const token = generateToken(user.id, res);
    res.status(201)
        .json(
            {
                status: 'success',
                data: { user: { id: user.id, name: user.name, email: user.email }, token: token }
            }
        );
}

const login = async (req, res) => {
    // res.json({ message: 'Login endpoint' });
    const { email, password } = req.body;

    // Check if user email exists
    const user = await prisma.user.findUnique({
        where: { email: email },
    });

    if (!user) {
        return res.status(400).json({ error: 'Invalid email or password' });
    }

    // Check if the provided password matches the user's password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) { return res.status(400).json({ error: 'Invalid email or password' }); }
    const token = generateToken(user.id, res);

    return res.status(201).json(
        {
            status: 'success',
            data: { user: { id: user.id, name: user.name, email: user.email }, token: token }
        }
    );
}

const logout = async (req, res) => {
res.cookie("jwt", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    expires: new Date(0),
});

    res.status(200).json({
        status: 'success',
        message: 'User logged out successfully'
    });
}
export { register, login, logout };