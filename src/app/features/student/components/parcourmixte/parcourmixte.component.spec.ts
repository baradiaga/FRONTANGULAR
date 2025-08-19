import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParcourmixteComponent } from './parcourmixte.component';

describe('ParcourmixteComponent', () => {
  let component: ParcourmixteComponent;
  let fixture: ComponentFixture<ParcourmixteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ParcourmixteComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ParcourmixteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
