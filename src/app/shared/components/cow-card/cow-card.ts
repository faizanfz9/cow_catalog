import { Component, Input } from '@angular/core';
import { CardModule } from 'primeng/card';
import { Cow } from '../../../core/models/cow.model';
import { RouterLink } from '@angular/router';
import { InputIconModule } from 'primeng/inputicon';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cow-card',
  imports: [CardModule, RouterLink, InputIconModule, CommonModule],
  templateUrl: './cow-card.html',
  styleUrl: './cow-card.scss',
})
export class CowCard {
  @Input() cow!: Cow;
}
