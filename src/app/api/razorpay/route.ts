/**
 * Payment processing is temporarily paused while orders are handled by inquiry.
 * Restore the Razorpay order creation flow here when checkout is re-enabled.
 */
function paymentPaused() {
  return Response.json(
    { error: "Online payments are temporarily unavailable. Please contact us to place an order." },
    { status: 503 },
  );
}

export async function GET() {
  return paymentPaused();
}

export async function POST() {
  return paymentPaused();
}
