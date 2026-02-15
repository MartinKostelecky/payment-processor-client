export enum PaymentMethod {
A2A = 'A2A',
CREDIT_CARD = 'CREDIT_CARD',
PAYPAL = 'PAYPAL'
}


export interface PaymentRequest {
amount: number
method: PaymentMethod
}