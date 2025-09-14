import Schema,{mongoose} from 'mongoose';

const PaymentSchema = new Schema(
    {
        bookingId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'bookings',
            required: true,
        },
        customerId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'users',
            required: true,
        },
        providerId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'users',
            required: true,
        },
        amount: {
            type: Number,
            required: true,
        },
        currency: {
            type: String,
            required: true,
        },
        status: {
            type: String,
            required: true,
        },
        paymentGateway: {
            type: String,
            required: true,
        },
        gatewayPaymentId: {
            type: String,
            required: true,
        },
        receiptUrl: {
            type: String,
        },
        paymentMethod: {
            type: String,
        },
        refundHistory: {
            type: mongoose.Schema.Types.Mixed,
            default: [],
        },
    },
    {
        timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' },
    }
);

export const Payment = mongoose.model('Payments', PaymentSchema);