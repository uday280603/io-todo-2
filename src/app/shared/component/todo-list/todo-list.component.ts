import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../../model/Itodo';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss'],
})
export class TodoListComponent implements OnInit {
  @Input() getAlltodos!: Itodo[];

  @Output() emitEditObj: EventEmitter<Itodo> = new EventEmitter<Itodo>();
  @Output() emitRemoveId: EventEmitter<number> = new EventEmitter<number>();

  constructor(private _matDialog: MatDialog) {}

  ngOnInit(): void {}

  onEditTodo(editObj: Itodo) {
    this.emitEditObj.emit(editObj);
  }

  onRemove(removeId: number) {
    let config = new MatDialogConfig();
    config.width = '400px';
    config.disableClose = true;
    config.data = `Are you sure to remove the todo with id ${removeId}..?`;
    let _matRef = this._matDialog.open(GetConfirmComponent, config);
    _matRef.afterClosed().subscribe((getconfirm) => {
      if (getconfirm) {
        this.emitRemoveId.emit(removeId);
      }
    });
  }

  trackByFun(index: number, item: Itodo) {
    return item.id;
  }
}
