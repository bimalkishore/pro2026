import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomdirectiveComponent } from './customdirective.component';

describe('CustomdirectiveComponent', () => {
  let component: CustomdirectiveComponent;
  let fixture: ComponentFixture<CustomdirectiveComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomdirectiveComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CustomdirectiveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
