import { ComponentFixture, TestBed, waitForAsync } from "@angular/core/testing";

import { DotjumpblackComponent } from "./dotjumpblack.component";

describe("DotjumpblackComponent", () => {
  let component: DotjumpblackComponent;
  let fixture: ComponentFixture<DotjumpblackComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [DotjumpblackComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DotjumpblackComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
