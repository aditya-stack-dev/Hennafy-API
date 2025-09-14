import Schema,{mongoose} from 'mongoose';

const reviewSchema = new Schema({
    bookingId: {
        type: Schema.Types.ObjectId,
        ref: 'bookings',
        required: true
    },
    customerId: {
        type: Schema.Types.ObjectId,
        ref: 'users',
        required: true
    },
    providerId: {
        type: Schema.Types.ObjectId,
        ref: 'users',
        required: true
    },
    rating: {
        type: Number,
        required: true
    },
    comment: {
        type: String,
        default: ''
    }
}, { timestamps: true });

export const Review = mongoose.model('Review', reviewSchema);