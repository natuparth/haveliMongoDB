import { Component, OnInit, ChangeDetectionStrategy } from "@angular/core";

@Component({
  selector: "app-circle-load",
  templateUrl: "./circle-load.component.html",
  styleUrls: ["./circle-load.component.css"],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class CircleLoadComponent implements OnInit {
  constructor() {}

  ngOnInit() {}
}
