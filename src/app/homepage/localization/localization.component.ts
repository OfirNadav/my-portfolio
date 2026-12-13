import { Component, OnInit, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'onv-localization',
  templateUrl: './localization.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  encapsulation: ViewEncapsulation.None,
})
export class LocalizationComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
