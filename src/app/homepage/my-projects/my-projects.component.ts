import { Component, OnInit, ViewEncapsulation, ChangeDetectionStrategy } from "@angular/core";
import { RouterModule } from "@angular/router";

@Component({
  selector: "onv-my-projects",
  templateUrl: "./my-projects.component.html",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [RouterModule],
})
export class MyProjectsComponent implements OnInit {
  constructor() {}

  ngOnInit() {}
}
