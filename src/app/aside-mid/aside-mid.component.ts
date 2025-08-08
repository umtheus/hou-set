import { Component } from '@angular/core';
import { DragScrollComponent, DragScrollItemDirective } from 'ngx-drag-scroll';
@Component({
  selector: 'app-aside-mid',
  imports: [DragScrollComponent, DragScrollItemDirective],
  templateUrl: './aside-mid.component.html',
  styleUrl: './aside-mid.component.css',
})
export class AsideMidComponent {}
