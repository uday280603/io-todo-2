import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from '../../model/Itodo';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit , OnChanges{

  isInEditMode  : boolean = false;
  @Input()editObj!: Itodo;
  @ViewChild('todoForm')todoForm!: NgForm;

  @Output() emitNewTodoObj : EventEmitter<Itodo> = new EventEmitter<Itodo>()
   @Output() emitUpdatedTodoObj : EventEmitter<Itodo> = new EventEmitter<Itodo>()

  constructor() { }
  ngOnChanges(changes: SimpleChanges): void {
   if(!!changes['editObj'].currentValue){
    this.isInEditMode = true;
    this.todoForm.form.patchValue(this.editObj);
   }
  }

  ngOnInit(): void {
  }
  onAddTodo(){
    if(this.todoForm.valid){
      let NEW_OBJ : Itodo = {
         id:  Date.now(),
         ...this.todoForm.value
      }
      this.emitNewTodoObj.emit(NEW_OBJ);
      this.todoForm.reset()

    }

  }

  onUpdateTodo(){
    if(this.todoForm.valid){
      let UPDATED_OBJ : Itodo = {
         id: this.editObj.id,
         ...this.todoForm.value
      }
      this.emitUpdatedTodoObj.emit(UPDATED_OBJ);
      this.todoForm.reset();
      this.isInEditMode = false;

    }

  }

}
