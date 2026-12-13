import { AfterViewInit, Component, ViewEncapsulation, ChangeDetectionStrategy } from "@angular/core";
import { RouterLink } from "@angular/router";
import { AppService } from "../app.service";
import { MenuComponent } from "../menu/menu.component";
import { COMPANIES } from "./companies";

@Component({
  selector: "onv-portfolio",
  templateUrl: "./portfolio.component.html",
  styleUrl: "./portfolio.component.scss",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [MenuComponent, RouterLink],
})
export class PortfolioComponent implements AfterViewInit {
  readonly companies = COMPANIES;

  constructor(private appService: AppService) {}

  // The company list only exists in the DOM once the view has rendered.
  ngAfterViewInit() {
    // Without this the background slider stays in the page flow when the
    // page is opened directly, pushing all content down.
    this.appService.slippry();
    this.appService.scrollReveal();
  }
}
