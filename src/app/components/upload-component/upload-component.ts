import { Component, inject } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { ClientService } from '../../services/client-service';
import { ToastModule } from 'primeng/toast';
import { FileUploadModule, FileSelectEvent } from 'primeng/fileupload';
import { MessageService } from 'primeng/api';
import { FileUploafService } from '../../services/file-uploaf-service';
import { ProgressSpinnerModule } from 'primeng/progressspinner';

interface UploadEvent {
    originalEvent: Event;
    files: File[];
}

@Component({
  selector: 'app-upload-component',
  standalone: true,
  imports: [
    ButtonModule,
    FileUploadModule,
    ToastModule,
    ProgressSpinnerModule
  ],
  providers: [
    MessageService
  ],
  templateUrl: './upload-component.html',
  styleUrl: './upload-component.css',
})
export class UploadComponent {

  servicClient = inject(ClientService);
  servicUploadFile = inject(FileUploafService);
  messageService = inject(MessageService);

  selectedFile: File | null = null;
  loading = false;

  onSelect(event: any): void {
    this.selectedFile = event.files[0];
  }

  uploadFile(event: FileSelectEvent) {
    
    this.selectedFile = event.files[0];
    this.messageService.add({ severity: 'info', summary: 'Success', detail: 'File Uploaded with Auto Mode' });

    if (!this.selectedFile) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Advertencia',
        detail: 'Debe seleccionar un archivo'
      });
      this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Error al cargar archivo' });
      return;
    }
    this.loading = true;
    
    this.servicUploadFile.uploadFile(this.selectedFile)
      .subscribe({
        next: (response) => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: `Archivo ${response.fileName} subido correctamente`
          });
          this.selectedFile = null;
          this.loading = false;
        },
        error: (err) => {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: err?.error?.error || 'Error al subir archivo'
          });
          this.loading = false;
      }
      });

    /*this.servicClient.getAll().subscribe({
      next: data => {
        console.log('Respuesta del servicio:', data);
        alert('Servicio llamado correctamente');
      },
      error: err => {
        console.error(err);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Error al cargar archivo' });
      }
    });*/
  }

}
