export type PaymentMethod = 'cash_on_delivery' | 'stripe';

export interface PaymentRequest {
  orderId: string;
  amount: number;
  method: PaymentMethod;
}

export interface PaymentGateway {
  processPayment(input: PaymentRequest): Promise<{ success: boolean; reference: string }>;
}

class CashOnDeliveryGateway implements PaymentGateway {
  async processPayment(input: PaymentRequest): Promise<{ success: boolean; reference: string }> {
    return { success: true, reference: `cod-${input.orderId}` };
  }
}

class StripePlaceholderGateway implements PaymentGateway {
  async processPayment(input: PaymentRequest): Promise<{ success: boolean; reference: string }> {
    return { success: false, reference: `stripe-placeholder-${input.orderId}` };
  }
}

export const paymentGatewayFactory = (method: PaymentMethod): PaymentGateway => {
  if (method === 'cash_on_delivery') {
    return new CashOnDeliveryGateway();
  }

  return new StripePlaceholderGateway();
};
