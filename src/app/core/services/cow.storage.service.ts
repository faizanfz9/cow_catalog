import { Injectable } from "@angular/core";
import { Cow } from "../models/cow.model";

@Injectable({
    providedIn: 'root'
})

export class CowStorageService {
    private readonly KEY: string = 'cow_catalog';

    // To Get All Cows
    getAll(): Cow[] {
        return JSON.parse(localStorage.getItem(this.KEY) as string);
    }

    // To Save Cows Locally
    save(cows: Cow[]) {
        localStorage.setItem(this.KEY, JSON.stringify(cows));
    }
}