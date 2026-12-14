/** Verifies a reCAPTCHA token with Google. Shared by the form API routes. */
export async function verifyRecaptcha(token: string) {
  // The secret key is configured in the hosting environment and must never be committed.
  const secretKey = process.env.RECAPTCHA_SECRET_KEY
  if (!secretKey) {
    console.error("RECAPTCHA_SECRET_KEY is not set")
    return false
  }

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
