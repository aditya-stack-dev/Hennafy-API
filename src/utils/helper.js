const imageHandler = (requestedFile) => {
    if (requestedFile) {
        var curentFile;
        var imageURL;
        const file = requestedFile;
        if (file.mimetype === 'image/png' || file.mimetype === 'image/jpg' || file.mimetype === 'image/jpeg') {
            curentFile = requestedFile;
            imageURL = curentFile.path;
            return imageURL;
        }
        else {
            imageURL = req.file.path;
            //delete recently bad formate uploaded file
            fs.unlink(imageURL, (req, res, err, next) => {
                if (err) throw err;
            });
            return next(new ErrorResponse('file is not image! Please provide an image', 400));
        }
    }
}

const generatePatientUID = () => {
    const digits = '0123654789';
    let num = '';
    var uid;
    for (let i = 0; i < 4; i++) {
        num += digits[Math.floor(Math.random() * 10)];
    }
    const year = new Date().getFullYear();
    const month = new Date().getMonth() + 1;
    const modifiedMonth = month.toString().length > 1 ? month : ('0' + month);
    console.log(modifiedMonth);
    uid ="MPG" + year + "" + modifiedMonth + "" + num;
    return uid;
}
module.exports = { imageHandler,generatePatientUID };