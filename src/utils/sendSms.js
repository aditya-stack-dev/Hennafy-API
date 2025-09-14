const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;

const sendSms = (phone, message) => {
    const client = require('twilio')(accountSid, authToken);
    client.messages.create({
        body: message,
        from: process.env.TWILIO_PHONE_NUMBER,
        to: phone
    }).then(message => { console.log(message.sid) });
}

const generateOTP = (digit) => {
    // digits === (undefined || 0 || null) ? 4 : digit;
    const digits = '0123654789';
    let OTP = '';   
    for (let i = 0; i < digit; i++) {
        OTP += digits[Math.floor(Math.random() * 10)];
    }
    return OTP;
}


const generateRandomPassword=(length)=>{
    var result           = '';
    var characters       = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    var charactersLength = characters.length;
    for ( var i = 0; i < length; i++ ) {
       result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
}
module.exports = {sendSms,generateOTP,generateRandomPassword};