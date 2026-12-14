import { ComponentFixture, TestBed, waitForAsync } from "@angular/core/testing";

import { SplitexpenseComponent } from "./splitexpense.component";

describe("SplitexpenseComponent", () => {
  let component: SplitexpenseComponent;
  let fixture: ComponentFixture<SplitexpenseComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [SplitexpenseComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SplitexpenseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  xit("should create", () => {
    expect(component).toBeTruthy();
  });
});
