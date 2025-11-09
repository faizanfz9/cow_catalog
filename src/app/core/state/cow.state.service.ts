import { Injectable } from "@angular/core";
import { CowStorageService } from "../services/cow.storage.service";
import { BehaviorSubject } from "rxjs";
import { Cow } from "../models/cow.model";

@Injectable({
    providedIn: 'root'
})

export class CowStateService {
    private cowsSubject = new BehaviorSubject<Cow[]>([]);
    cows$ = this.cowsSubject.asObservable();

    constructor(private storage: CowStorageService) {
        this.loadCows()
    }

    // To Load Cows from Storage
    loadCows() {
        const cows = this.storage.getAll();
        console.log('Loaded Cows:', cows);
        this.cowsSubject.next(cows ? cows : []);
    }

    // To Add Cow
    addCow(cow: Cow) {
        const cows = this.cowsSubject.value ? [...this.cowsSubject.value] : []
        const updatedList = [...cows, cow];
        this.cowsSubject.next(updatedList);
        this.storage.save(updatedList);
    }

    // To Get Cow by ID
    getCowById(id: string): Cow | undefined {
        const cows = this.cowsSubject.value;
        return cows.find(cow => cow.id === id);
    }

    // To Check if Ear Tag Exists
    earTagExists(earTag: string): boolean {
        const cows = this.cowsSubject.value || [];
        return cows.some(cow => cow.id.toLowerCase() === earTag.toLowerCase().trim());
    }
    
}