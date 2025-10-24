import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
    image: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    description: {
        type: String,
        required: true
    }

}, {
    timestamps: true
})

export const Book = mongoose.model('bookModel', bookSchema);