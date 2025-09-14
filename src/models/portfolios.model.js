import Schema,{mongoose} from 'mongoose';

const portfolioSchema = new Schema({
    imageUrl: {
        type: String,
        required: true
    },
    caption: {
        type: String,
        required: true
    },
    providerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',
        required: true
    }
}, {
    timestamps: true
});

export const Portfolio = mongoose.model('Portfolios', portfolioSchema);