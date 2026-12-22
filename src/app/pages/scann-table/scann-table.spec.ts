import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ScannTable } from './scann-table';

describe('ScannTable', () => {
  let component: ScannTable;
  let fixture: ComponentFixture<ScannTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScannTable],
    }).compileComponents();

    fixture = TestBed.createComponent(ScannTable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
