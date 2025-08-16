import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestChapitreComponent } from './test-chapitre.component';

describe('TestChapitreComponent', () => {
  let component: TestChapitreComponent;
  let fixture: ComponentFixture<TestChapitreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TestChapitreComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TestChapitreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
