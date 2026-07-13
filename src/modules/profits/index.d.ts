import { Customer } from "../auth/store/store";

export interface Payment {
    _id: string,
    customer: Customer,
    date: string,
    ride: string,
    amount: number
};