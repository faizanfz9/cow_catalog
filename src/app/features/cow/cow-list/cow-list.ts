import { Component, OnInit } from '@angular/core';
import { CardModule } from 'primeng/card';
import { Cow } from '../../../core/models/cow.model';
import { ButtonModule } from 'primeng/button';
import { InputIconModule } from 'primeng/inputicon';
import { IconFieldModule } from 'primeng/iconfield';
import { InputTextModule } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';
import { SelectModule } from 'primeng/select';
import { CowStateService } from '../../../core/state/cow.state.service';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs/operators';
import { CowCard } from '../../../shared/components/cow-card/cow-card';

@Component({
  selector: 'app-cow-list',
  imports: [
    CardModule, 
    ButtonModule, 
    InputIconModule, 
    IconFieldModule, 
    FormsModule,
    SelectModule,
    CommonModule,
    InputTextModule,
    CowCard],
  templateUrl: './cow-list.html',
  styleUrl: './cow-list.scss',
})
export class CowList implements OnInit {
  pen: string[] = ["Milking", "Calving", "Calf", "Sick", "Heifer", "Holding", "Feeding", "Weaning"];
  status: string[] = ['Active', 'In Treatment', 'Deceased'];

  selectedPen: string = '';
  selectedStatus: string = '';
  searchText: string = '';
  
  private isInitialLoad = true;

  constructor(
    public cowStateService: CowStateService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.queryParams.pipe(take(1)).subscribe(params => {
      if (params['search'] || params['pen'] || params['status']) {
        this.searchText = params['search'] || '';
        this.selectedPen = params['pen'] || '';
        this.selectedStatus = params['status'] || '';
        this.saveFilters();
      } else {
        this.loadFiltersFromStorage();
      }
      this.isInitialLoad = false;
    });
  }

  // To Get the filtered cows
  get filteredCows$(): Observable<Cow[]> {
    return this.cowStateService.cows$.pipe(
      map(allCows => {
        return allCows.filter(cow => {
          // To Check if cow matches the search filter (by tag number)
          const searchFilterActive = this.searchText?.trim().length > 0;
          const matchesSearchFilter = !searchFilterActive || 
            cow.id.toLowerCase().includes(this.searchText.toLowerCase().trim());

          // To Check if cow matches the pen filter
          const penFilterActive = this.selectedPen.length > 0;
          const matchesPenFilter = !penFilterActive || cow.pen === this.selectedPen;

          // To Check if cow matches the status filter
          const statusFilterActive = this.selectedStatus.length > 0;
          const matchesStatusFilter = !statusFilterActive || cow.status === this.selectedStatus;

          return matchesSearchFilter && matchesPenFilter && matchesStatusFilter;
        });
      })
    );
  }

  // To Update the query parameters for the URL
  updateQueryParams() {
    if (this.isInitialLoad) return;
    
    this.saveFilters();
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: this.buildQueryParams(),
      replaceUrl: true
    });
  }

  // To Clear the filters
  clearFilters() {
    this.searchText = '';
    this.selectedPen = '';
    this.selectedStatus = '';
    sessionStorage.removeItem('cowListFilters');
    this.router.navigate([], { relativeTo: this.route, queryParams: {} });
  }

  // To Save the filters to the session storage
  private saveFilters() {
    sessionStorage.setItem('cowListFilters', JSON.stringify({
      search: this.searchText,
      pen: this.selectedPen,
      status: this.selectedStatus
    }));
  }

  // To Load the filters from the session storage
  private loadFiltersFromStorage() {
    try {
      const stored = sessionStorage.getItem('cowListFilters');
      if (stored) {
        const filters = JSON.parse(stored);
        this.searchText = filters.search || '';
        this.selectedPen = filters.pen || '';
        this.selectedStatus = filters.status || '';
        this.router.navigate([], {
          relativeTo: this.route,
          queryParams: this.buildQueryParams(),
          replaceUrl: true
        });
      }
    } catch (e) {}
  }

  // To Build the query parameters for the URL
  private buildQueryParams() {
    const params: any = {};
    if (this.searchText?.trim()) {
      params['search'] = this.searchText.trim();
    }
    if (this.selectedPen) {
      params['pen'] = this.selectedPen
    };
    if (this.selectedStatus) {
      params['status'] = this.selectedStatus
    };
    return params;
  }
}
