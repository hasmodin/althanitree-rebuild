import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendEmail = async(from, to, subject, html) => {
    console.log(process.env.RESEND_API_KEY)
    const {data} = await resend.emails.send(
        from, to, subject, html
    )
    // console.log(data);
};