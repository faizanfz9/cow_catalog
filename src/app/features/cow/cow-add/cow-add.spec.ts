import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CowAdd } from './cow-add';

describe('CowAdd', () => {
  let component: CowAdd;
  let fixture: ComponentFixture<CowAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CowAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CowAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
