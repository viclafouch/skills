const REFUND_FEE = 0.05

export const computeRefund = (paidCents) => {
  return Math.round(paidCents * (1 - REFUND_FEE))
}
