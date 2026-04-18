import twilio from "twilio"
import { TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_PHONE_NUMBER, NODE_ENV } from "../config/env.js"

const client = twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN)

export const sendOTP = async (phone, otp) => {
  if (!TWILIO_ACCOUNT_SID || !TWILIO_AUTH_TOKEN || !TWILIO_PHONE_NUMBER) {
    console.log(`OTP skipped (missing Twilio config) for ${phone}: ${otp}`)
    return
  }
  if (NODE_ENV === "development") {
    console.log(`Mock SMS to ${phone}: Your OTP is ${otp}`)
    return
  }
  await client.messages.create({
    body: `Your EazyWed OTP is ${otp}`,
    from: TWILIO_PHONE_NUMBER,
    to: phone,
  })
}
