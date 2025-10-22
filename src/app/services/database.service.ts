import { Injectable } from '@angular/core';
import { CapacitorSQLite, SQLiteConnection, SQLiteDBConnection } from '@capacitor-community/sqlite';
import { Capacitor } from '@capacitor/core';

export interface Task {
  id?: number;
  title: string;
  description: string;
  category: string;
  priority: string;
  status: string;
}

@Injectable({
  providedIn: 'root'
})
export class DatabaseService {
  private sqlite: SQLiteConnection = new SQLiteConnection(CapacitorSQLite);
  private db: SQLiteDBConnection | null = null;
  private isDbReady: boolean = false;

  constructor() {
    this.initializeDatabase();
  }

  async initializeDatabase() {
    try {
      if (Capacitor.getPlatform() === 'web') {
        // Para desarrollo web, usaremos localStorage como fallback
        this.isDbReady = true;
        return;
      }

      // Crear conexión a la base de datos
      this.db = await this.sqlite.createConnection('todoApp.db', false, 'no-encryption', 1, false);
      
      // Abrir la base de datos
      await this.db.open();

      // Crear tabla tasks si no existe
      const createTableQuery = `
        CREATE TABLE IF NOT EXISTS tasks (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          title TEXT NOT NULL,
          description TEXT NOT NULL,
          category TEXT NOT NULL,
          priority TEXT NOT NULL,
          status TEXT NOT NULL
        );
      `;

      await this.db.execute(createTableQuery);
      this.isDbReady = true;
      
      console.log('Base de datos inicializada correctamente');
    } catch (error) {
      console.error('Error al inicializar la base de datos:', error);
      // Fallback a localStorage para desarrollo
      this.isDbReady = true;
    }
  }

  // CREATE - Crear nueva tarea
  async createTask(task: Task): Promise<boolean> {
    try {
      if (Capacitor.getPlatform() === 'web') {
        return this.createTaskLocalStorage(task);
      }

      if (!this.db || !this.isDbReady) {
        await this.initializeDatabase();
      }

      const query = `
        INSERT INTO tasks (title, description, category, priority, status)
        VALUES (?, ?, ?, ?, ?);
      `;

      const result = await this.db!.run(query, [
        task.title,
        task.description,
        task.category,
        task.priority,
        task.status
      ]);

      return result.changes?.changes! > 0;
    } catch (error) {
      console.error('Error al crear tarea:', error);
      return false;
    }
  }

  // READ - Obtener todas las tareas
  async getAllTasks(): Promise<Task[]> {
    try {
      if (Capacitor.getPlatform() === 'web') {
        return this.getAllTasksLocalStorage();
      }

      if (!this.db || !this.isDbReady) {
        await this.initializeDatabase();
      }

      const query = 'SELECT * FROM tasks ORDER BY id DESC;';
      const result = await this.db!.query(query);
      
      return result.values || [];
    } catch (error) {
      console.error('Error al obtener tareas:', error);
      return [];
    }
  }

  // READ - Obtener tareas filtradas
  async getTasksByFilter(filterType: string, filterValue: string): Promise<Task[]> {
    try {
      if (Capacitor.getPlatform() === 'web') {
        return this.getTasksByFilterLocalStorage(filterType, filterValue);
      }

      if (!this.db || !this.isDbReady) {
        await this.initializeDatabase();
      }

      const query = `SELECT * FROM tasks WHERE ${filterType} = ? ORDER BY id DESC;`;
      const result = await this.db!.query(query, [filterValue]);
      
      return result.values || [];
    } catch (error) {
      console.error('Error al filtrar tareas:', error);
      return [];
    }
  }

  // UPDATE - Actualizar tarea
  async updateTask(task: Task): Promise<boolean> {
    try {
      if (Capacitor.getPlatform() === 'web') {
        return this.updateTaskLocalStorage(task);
      }

      if (!this.db || !this.isDbReady) {
        await this.initializeDatabase();
      }

      const query = `
        UPDATE tasks 
        SET title = ?, description = ?, category = ?, priority = ?, status = ?
        WHERE id = ?;
      `;

      const result = await this.db!.run(query, [
        task.title,
        task.description,
        task.category,
        task.priority,
        task.status,
        task.id
      ]);

      return result.changes?.changes! > 0;
    } catch (error) {
      console.error('Error al actualizar tarea:', error);
      return false;
    }
  }

  // DELETE - Eliminar tarea
  async deleteTask(id: number): Promise<boolean> {
    try {
      if (Capacitor.getPlatform() === 'web') {
        return this.deleteTaskLocalStorage(id);
      }

      if (!this.db || !this.isDbReady) {
        await this.initializeDatabase();
      }

      const query = 'DELETE FROM tasks WHERE id = ?;';
      const result = await this.db!.run(query, [id]);

      return result.changes?.changes! > 0;
    } catch (error) {
      console.error('Error al eliminar tarea:', error);
      return false;
    }
  }

  // Métodos fallback para localStorage (desarrollo web)
  private createTaskLocalStorage(task: Task): boolean {
    try {
      const tasks = this.getAllTasksLocalStorage();
      const newTask = { ...task, id: Date.now() };
      tasks.push(newTask);
      localStorage.setItem('todoTasks', JSON.stringify(tasks));
      return true;
    } catch (error) {
      console.error('Error en localStorage:', error);
      return false;
    }
  }

  private getAllTasksLocalStorage(): Task[] {
    try {
      const tasks = localStorage.getItem('todoTasks');
      return tasks ? JSON.parse(tasks) : [];
    } catch (error) {
      console.error('Error en localStorage:', error);
      return [];
    }
  }

  private getTasksByFilterLocalStorage(filterType: string, filterValue: string): Task[] {
    try {
      const tasks = this.getAllTasksLocalStorage();
      return tasks.filter(task => (task as any)[filterType] === filterValue);
    } catch (error) {
      console.error('Error en localStorage:', error);
      return [];
    }
  }

  private updateTaskLocalStorage(task: Task): boolean {
    try {
      const tasks = this.getAllTasksLocalStorage();
      const index = tasks.findIndex(t => t.id === task.id);
      if (index !== -1) {
        tasks[index] = task;
        localStorage.setItem('todoTasks', JSON.stringify(tasks));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error en localStorage:', error);
      return false;
    }
  }

  private deleteTaskLocalStorage(id: number): boolean {
    try {
      const tasks = this.getAllTasksLocalStorage();
      const filteredTasks = tasks.filter(task => task.id !== id);
      localStorage.setItem('todoTasks', JSON.stringify(filteredTasks));
      return true;
    } catch (error) {
      console.error('Error en localStorage:', error);
      return false;
    }
  }
}