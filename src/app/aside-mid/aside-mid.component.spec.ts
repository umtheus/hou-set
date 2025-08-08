import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AsideMidComponent } from './aside-mid.component';

describe('AsideMidComponent', () => {
  let component: AsideMidComponent;
  let fixture: ComponentFixture<AsideMidComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AsideMidComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AsideMidComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
