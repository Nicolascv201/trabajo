import { Component, OnInit } from '@angular/core';
import { ModalController, AlertController, ToastController } from '@ionic/angular';
import { DatabaseService, Task } from '../services/database.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {
  tasks: Task[] = [];
  allTasks: Task[] = [];
  selectedFilter: string = 'all';
  filterValue: string = '';

  categories = ['trabajo', 'estudios', 'hogar', 'personal', 'salud'];
  priorities = ['baja', 'media', 'alta'];

  constructor(
    private databaseService: DatabaseService,
    private modalController: ModalController,
    private alertController: AlertController,
    private toastController: ToastController
  ) {}

  async ngOnInit() {
    await this.loadTasks();
  }

  async ionViewWillEnter() {
    await this.loadTasks();
  }

  async loadTasks() {
    try {
      this.allTasks = await this.databaseService.getAllTasks();
      this.tasks = [...this.allTasks];
    } catch (error) {
      console.error('Error al cargar tareas:', error);
      this.showToast('Error al cargar las tareas', 'danger');
    }
  }

  onFilterChange(event: any) {
    this.selectedFilter = event.detail.value;
    this.filterValue = '';
    if (this.selectedFilter === 'all') {
      this.tasks = [...this.allTasks];
    }
  }

  async applyFilter() {
    if (this.selectedFilter === 'all' || !this.filterValue) {
      this.tasks = [...this.allTasks];
      return;
    }

    try {
      this.tasks = await this.databaseService.getTasksByFilter(this.selectedFilter, this.filterValue);
    } catch (error) {
      console.error('Error al filtrar tareas:', error);
      this.showToast('Error al filtrar las tareas', 'danger');
    }
  }

  getFilterPlaceholder(): string {
    return this.selectedFilter === 'category' ? 'Seleccionar categoría' : 'Seleccionar prioridad';
  }

  getFilterOptions(): string[] {
    return this.selectedFilter === 'category' ? this.categories : this.priorities;
  }

  async openTaskModal(task?: Task) {
    const { TaskModalPage } = await import('../task-modal/task-modal.page');
    
    const modal = await this.modalController.create({
      component: TaskModalPage,
      componentProps: {
        task: task || null,
        isEdit: !!task
      }
    });

    modal.onDidDismiss().then((result) => {
      if (result.data && result.data.saved) {
        this.loadTasks();
      }
    });

    return await modal.present();
  }

  async editTask(task: Task) {
    await this.openTaskModal(task);
  }

  async toggleTaskStatus(task: Task) {
    const updatedTask = {
      ...task,
      status: task.status === 'completada' ? 'pendiente' : 'completada'
    };

    try {
      const success = await this.databaseService.updateTask(updatedTask);
      if (success) {
        await this.loadTasks();
        this.showToast(
          `Tarea marcada como ${updatedTask.status}`, 
          updatedTask.status === 'completada' ? 'success' : 'primary'
        );
      } else {
        this.showToast('Error al actualizar la tarea', 'danger');
      }
    } catch (error) {
      console.error('Error al cambiar estado de tarea:', error);
      this.showToast('Error al actualizar la tarea', 'danger');
    }
  }

  async deleteTask(task: Task) {
    const alert = await this.alertController.create({
      header: 'Confirmar eliminación',
      message: `¿Estás seguro de que deseas eliminar la tarea "${task.title}"?`,
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: async () => {
            try {
              const success = await this.databaseService.deleteTask(task.id!);
              if (success) {
                await this.loadTasks();
                this.showToast('Tarea eliminada correctamente', 'success');
              } else {
                this.showToast('Error al eliminar la tarea', 'danger');
              }
            } catch (error) {
              console.error('Error al eliminar tarea:', error);
              this.showToast('Error al eliminar la tarea', 'danger');
            }
          }
        }
      ]
    });

    await alert.present();
  }

  async openCredits() {
    const { CreditsPage } = await import('../credits/credits.page');
    
    const modal = await this.modalController.create({
      component: CreditsPage
    });

    return await modal.present();
  }

  trackByTaskId(index: number, task: Task): number {
    return task.id!;
  }

  getCategoryColor(category: string): string {
    const colors: { [key: string]: string } = {
      'trabajo': 'primary',
      'estudios': 'secondary',
      'hogar': 'tertiary',
      'personal': 'success',
      'salud': 'warning'
    };
    return colors[category] || 'medium';
  }

  getCategoryIcon(category: string): string {
    const icons: { [key: string]: string } = {
      'trabajo': 'briefcase-outline',
      'estudios': 'school-outline',
      'hogar': 'home-outline',
      'personal': 'person-outline',
      'salud': 'fitness-outline'
    };
    return icons[category] || 'ellipse-outline';
  }

  getPriorityColor(priority: string): string {
    const colors: { [key: string]: string } = {
      'baja': 'success',
      'media': 'warning',
      'alta': 'danger'
    };
    return colors[priority] || 'medium';
  }

  getPriorityIcon(priority: string): string {
    const icons: { [key: string]: string } = {
      'baja': 'chevron-down-outline',
      'media': 'remove-outline',
      'alta': 'chevron-up-outline'
    };
    return icons[priority] || 'ellipse-outline';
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
