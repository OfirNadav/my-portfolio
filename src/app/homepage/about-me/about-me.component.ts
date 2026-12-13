import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'onv-about-me',
  templateUrl: './about-me.component.html',
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
})
export class AboutMeComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
