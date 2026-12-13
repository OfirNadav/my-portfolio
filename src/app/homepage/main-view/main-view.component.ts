import { Component, OnInit, ViewEncapsulation, ChangeDetectionStrategy } from "@angular/core";
import { AppService } from "../../app.service";
import { MenuComponent } from "../../menu/menu.component";

@Component({
  selector: "onv-main-view",
  templateUrl: "./main-view.component.html",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [MenuComponent],
})
export class MainViewComponent implements OnInit {
  constructor(private appService: AppService) {}

  ngOnInit() {
    this.appService.typed();

    this.appService.slippry();

    this.appService.scrollReveal();
  }
}
