import { Customer } from "../auth/store/store";
import { Ride } from "../rides";

export interface Payouts {
    _id: string,
    driver: string,
    amount: number,
    total: number,
    status: string,
    payoutFrom: string,
    payoutTo: string,
    rides: Ride[]
};