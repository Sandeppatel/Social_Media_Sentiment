import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: {
        type: String,   
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: { 
        type: String,
        required: true
    }
}, { timestamps: true });


userSchema.statics.hashPossword = async function(password) {
    const bcrypt = await import('bcrypt');
    const saltRounds = 10;
    return await bcrypt.hash(password, saltRounds);
}

userSchema.methods.comparePassword = async function(password) {
    const bcrypt = await import('bcrypt');
    return await bcrypt.compare(password, this.password);
}

export const User = mongoose.model('User', userSchema);