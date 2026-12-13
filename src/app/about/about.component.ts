import { Component, OnInit, ViewEncapsulation, ChangeDetectionStrategy } from "@angular/core";
import { RouterLink } from "@angular/router";
import { AppService } from "../app.service";
import { MenuComponent } from "../menu/menu.component";

@Component({
  selector: "onv-about",
  templateUrl: "./about.component.html",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [MenuComponent, RouterLink],
})
export class AboutComponent implements OnInit {
  constructor(private appService: AppService) {}

  ngOnInit() {
    // Without this the background slider stays in the page flow when the
    // page is opened directly, pushing all content down.
    this.appService.slippry();
    this.appService.scrollReveal();
  }
}
