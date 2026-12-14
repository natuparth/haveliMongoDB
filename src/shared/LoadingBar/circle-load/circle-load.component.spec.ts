import { ComponentFixture, TestBed, waitForAsync } from "@angular/core/testing";

import { CircleLoadComponent } from "./circle-load.component";

describe("CircleLoadComponent", () => {
  let component: CircleLoadComponent;
  let fixture: ComponentFixture<CircleLoadComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [CircleLoadComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CircleLoadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
