import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../model/Itodo';
import { todoData } from '../../const/todoData';
import { SnackBarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {

  todoArr ! : Itodo [] 
  editObjectToPatch !: Itodo;

  constructor(private _snackbar : SnackBarService) { }

  ngOnInit(): void {

    this.todoArr = todoData
  }

  getNewTodo(newObj : Itodo){
    this.todoArr.unshift(newObj);
    this._snackbar.openSnackbar(`The todo with id ${newObj.id} is Added Successfully..!`)

  }
  getEditObj(editObj : Itodo){
    this.editObjectToPatch=editObj;

  }

  getUpdatedObj(updatedObj : Itodo){
    let GETINDEX = this.todoArr.findIndex(t => t.id === updatedObj.id);
    this.todoArr[GETINDEX] = updatedObj;
     this._snackbar.openSnackbar(`The todo with id ${updatedObj.id} is Updated Successfully..!`)
  }

  getRemoveId(removeId : number){
     let GETINDEX = this.todoArr.findIndex(t => t.id === removeId);
     this.todoArr.splice(GETINDEX,1);
      this._snackbar.openSnackbar(`The todo with id ${removeId} is Removed Successfully..!`)


  }

}
