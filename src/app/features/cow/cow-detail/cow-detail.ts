import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CowStateService } from '../../../core/state/cow.state.service';
import { Cow } from '../../../core/models/cow.model';
import { CommonModule, DatePipe } from '@angular/common';
import { CardModule } from 'primeng/card';
import { BadgeModule } from 'primeng/badge';
import { TableModule } from 'primeng/table';

@Component({
  selector: 'app-cow-detail',
  imports: [CommonModule, CardModule, BadgeModule, DatePipe, TableModule],
  templateUrl: './cow-detail.html',
  styleUrl: './cow-detail.scss',
})
export class CowDetail implements OnInit {
  cow: Cow | undefined;

  constructor(
    private route: ActivatedRoute,
    private cowStateService: CowStateService
  ) {}

  ngOnInit() {
    // To Get the cow by id
    const cowId = this.route.snapshot.paramMap.get('id');
    if (cowId) {
      this.cow = this.cowStateService.getCowById(cowId);
    }
  }

  // To Get the status severity
  getStatusSeverity(status: string) {
    switch (status) {
      case 'Active':
        return 'success';
      case 'In Treatment':
        return 'warn';
      case 'Deceased':
        return 'danger';
      default:
        return 'info';
    }
  }
}
