import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CowCard } from './cow-card';

describe('CowCard', () => {
  let component: CowCard;
  let fixture: ComponentFixture<CowCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CowCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CowCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
