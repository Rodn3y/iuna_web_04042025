/** Verifies a reCAPTCHA token with Google. Shared by the form API routes. */
export async function verifyRecaptcha(token: string) {
  // Use the environment variable for the secret key
  const secretKey = process.env.RECAPTCHA_SECRET_KEY || "6Lc2tAArAAAAAC6EKo4rH1-dMC6j6NHQhqwz2Qyo"

  try {
    const response = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: `secret=${secretKey}&response=${token}`,
    })

    const data = await response.json()
    return data.success
  } catch (error) {
    console.error("reCAPTCHA verification error:", error)
    return false
  }
}
