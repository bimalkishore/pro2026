import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoopproductComponent } from './loopproduct.component';

describe('LoopproductComponent', () => {
  let component: LoopproductComponent;
  let fixture: ComponentFixture<LoopproductComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoopproductComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoopproductComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
