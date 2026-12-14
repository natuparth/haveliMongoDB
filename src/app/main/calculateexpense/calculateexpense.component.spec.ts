import { ComponentFixture, TestBed, waitForAsync } from "@angular/core/testing";

import { CalculateexpenseComponent } from "./calculateexpense.component";

describe("CalculateexpenseComponent", () => {
  let component: CalculateexpenseComponent;
  let fixture: ComponentFixture<CalculateexpenseComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [CalculateexpenseComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CalculateexpenseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  xit("should create", () => {
    expect(component).toBeTruthy();
  });
});
