import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisgterPage } from './regisgter-page';

describe('RegisgterPage', () => {
  let component: RegisgterPage;
  let fixture: ComponentFixture<RegisgterPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisgterPage],
    }).compileComponents();

    fixture = TestBed.createComponent(RegisgterPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
