import { Component, OnInit, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'onv-about-me',
  templateUrl: './about-me.component.html',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [RouterLink],
})
export class AboutMeComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
