import Schema,{mongoose} from 'mongoose';

const bookingSchema = new Schema(
  {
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
    serviceName: { 
      type: String, 
      required: true 
    },
    totalPrice: { 
      type: Number, 
      required: true 
    },
    date: { 
      type: Date, 
      required: true 
    },
    startTime: { 
      type: String, 
      required: true 
    },
    endTime: { 
      type: String, 
      required: true 
    },
    status: { 
      type: String,
      enum: [
        'PENDING',
        'CONFIRMED',
        'COMPLETED',
        'REJECTED',
        'CANCELLED',
        'EXPIRED'
      ],
      default: 'PENDING',
      required: true 
    },
    address: { 
      type: String, 
      required: true 
    },
    notes: { 
      type: String 
    },
    createdAt: { 
      type: Date, 
      default: Date.now 
    }
  },
  {
    timestamps: true
  }
);

export const Booking = mongoose.model('Booking', bookingSchema);