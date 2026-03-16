import {prisma} from '../config/db.js';
import bcrypt from 'bcryptjs';

const register = async (req,res) => {
    const {name, email, password} = req.body;
    
    // Check if user already exists
    const userExists = await prisma.user.findUnique({
        where: { email: email },
    });

     if (userExists) {
        return res.status(400).json({ error: 'User already exists' });    }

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

    res.status(201)
       .json(
        {
            status: 'success',
            data: { user: { id: user.id, name: user.name, email: user.email } }
        }
       );
}

const login = async (req,res) => {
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
    else {   res.status(201)
       .json(
        {
            status: 'success',
            data: { user: { id: user.id, name: user.name, email: user.email } }
        }
       ); }

}
export { register, login };