import { z } from 'zod';

export const checkoutFormSchema = z.object({
    name: z.string().min(2, { message: 'Name has to have at least 3 characters' }),
    surname: z.string().min(2, { message: 'Surname has to have at least 3 characters' }),
    email: z.string().email({ message: 'You have entered a valid email address' }),
    phone: z.string().min(10, { message: 'You have entered a valid phone number' }),
    postAddress: z.string().min(5, { message: 'Please enter a valid address' }),
    deliveryAddress: z.string().min(5, { message: 'Please enter a valid delivery address' }),
    comment: z.string().optional(),
});

export type CheckoutFormValues = z.infer<typeof checkoutFormSchema>;