import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReactiveformArrayComponent } from './reactiveform-array.component';

describe('ReactiveformArrayComponent', () => {
  let component: ReactiveformArrayComponent;
  let fixture: ComponentFixture<ReactiveformArrayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveformArrayComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReactiveformArrayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
