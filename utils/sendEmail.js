const nodemailer = require('nodemailer');

const sendEmail = async (option) => {
    // configurer le service de messagerie
    const transporter = nodemailer.createTransport({
        service: 'Gmail',
        auth: {
            user:process.env.EMAIL_USER, //adresse email de l'expéditeur
            pass:process.env.EMAIL_PASS // mot de passe de l'expéditeur
        }
    });

    //definir le contenu de l'email
    const mailOptions = {
        from: process.env.EMAIL_USER, // adresse email de l'expéditeur
        to: option.email, // adresse email du destinataire
        subject: option.subject, // sujet de l'email
        text: option.message, // contenu de l'email
        html: option.html // contenu de l'email en format HTML (optionnel)

    };

    await transporter.sendMail(mailOptions);

};
module.exports = sendEmail;