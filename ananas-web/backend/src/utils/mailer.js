import nodemailer from 'nodemailer'

const transport = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_FROM,
    pass: process.env.EMAIL_API_KEY,
  },
})

export async function sendInquiryEmail(inquiry) {
  await transport.sendMail({
    from:    `"Ananas Website" <${process.env.EMAIL_FROM}>`,
    to:      process.env.CONTACT_TO_EMAIL,
    subject: `New Bulk Inquiry from ${inquiry.name}`,
    text: `
Name:     ${inquiry.name}
Company:  ${inquiry.company || '—'}
Email:    ${inquiry.email}
Phone:    ${inquiry.phone   || '—'}
Interest: ${inquiry.interest}
Quantity: ${inquiry.quantity || '—'}
Message:  ${inquiry.message  || '—'}
    `.trim(),
  })
}

