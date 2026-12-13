import { Component, OnInit, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'onv-skills',
  templateUrl: './skills.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  encapsulation: ViewEncapsulation.None,
})
export class SkillsComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
