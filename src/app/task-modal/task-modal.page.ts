import { Component, OnInit, Input } from '@angular/core';
import { ModalController, ToastController } from '@ionic/angular';
import { DatabaseService, Task } from '../services/database.service';

@Component({
  selector: 'app-task-modal',
  templateUrl: './task-modal.page.html',
  styleUrls: ['./task-modal.page.scss'],
  standalone: false,
})
export class TaskModalPage implements OnInit {
  @Input() task: Task | null = null;
  @Input() isEdit: boolean = false;

  taskData: Task = {
    title: '',
    description: '',
    category: '',
    priority: '',
    status: 'pendiente'
  };

  constructor(
    private modalController: ModalController,
    private databaseService: DatabaseService,
    private toastController: ToastController
  ) {}

  ngOnInit() {
    if (this.task && this.isEdit) {
      this.taskData = { ...this.task };
    }
  }

  async saveTask() {
    try {
      let success = false;

      if (this.isEdit && this.task) {
        // Actualizar tarea existente
        const updatedTask = { ...this.taskData, id: this.task.id };
        success = await this.databaseService.updateTask(updatedTask);
      } else {
        // Crear nueva tarea
        success = await this.databaseService.createTask(this.taskData);
      }

      if (success) {
        await this.showToast(
          this.isEdit ? 'Tarea actualizada correctamente' : 'Tarea creada correctamente',
          'success'
        );
        this.dismiss(true);
      } else {
        await this.showToast('Error al guardar la tarea', 'danger');
      }
    } catch (error) {
      console.error('Error al guardar tarea:', error);
      await this.showToast('Error al guardar la tarea', 'danger');
    }
  }

  dismiss(saved: boolean = false) {
    this.modalController.dismiss({
      saved: saved
    });
  }

  setPriority(priority: string) {
    this.taskData.priority = priority;
  }

  async showToast(message: string, color: string = 'primary') {
    const toast = await this.toastController.create({
      message,
      duration: 2000,
      color,
      position: 'bottom'
    });
    await toast.present();
  }
}
