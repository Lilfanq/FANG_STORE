import nodemailer from 'nodemailer'

function createTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
    throw new Error('SMTP configuration is missing')
  }
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number.parseInt(SMTP_PORT, 10),
    secure: false,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS
    }
  })
}

export async function sendOrderEmail({ to, subject, html }) {
  const from = process.env.ORDER_EMAIL_FROM || process.env.SMTP_USER
  if (!from) {
    throw new Error('ORDER_EMAIL_FROM or SMTP_USER is required')
  }
  const transporter = createTransporter()
  await transporter.sendMail({
    from,
    to,
    subject,
    html
  })
}

export async function sendWelcomeEmail({ to, fullName }) {
  await sendOrderEmail({
    to,
    subject: 'Welcome to FANG - Account Created',
    html: `
      <h2>Welcome ${fullName || ''} to FANG</h2>
      <p>Your account has been created successfully.</p>
      <p>You can now sign in and manage profile, orders and checkout faster.</p>
    `
  })
}
