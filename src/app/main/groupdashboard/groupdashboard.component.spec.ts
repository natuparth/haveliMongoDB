import { ComponentFixture, TestBed, waitForAsync } from "@angular/core/testing";

import { GroupdashboardComponent } from "./groupdashboard.component";

describe("GroupdashboardComponent", () => {
  let component: GroupdashboardComponent;
  let fixture: ComponentFixture<GroupdashboardComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [GroupdashboardComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GroupdashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  xit("should create", () => {
    expect(component).toBeTruthy();
  });
});
