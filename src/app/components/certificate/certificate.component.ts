import { Component, ElementRef, ViewChild, Input } from '@angular/core';
import Swal from 'sweetalert2';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { CommonModule } from '@angular/common';
import { Module } from 'src/app/interfaces/modules.interface';
import { ModulesService } from 'src/app/services/modules.service';

@Component({
  selector: 'app-certificate',
  templateUrl: './certificate.component.html',
  styleUrls: ['./certificate.component.scss']
})
export class CertificateComponent {
  constructor(
    private _moduleService: ModulesService
  ) {}

  @ViewChild('certificado', { static: false })
  certificado!: ElementRef<HTMLDivElement>;

  nombreParticipante = '';
  fechaGeneracion = '';
  @Input() module: Module | undefined;

  async abrirModalYGenerarPdf(): Promise<void> {
    if (this.module?.nombreGuardado == null) {
      const result = await Swal.fire({
        title: 'Generar certificado',
        input: 'text',
        inputLabel: 'Nombre completo',
        showCancelButton: true,
        confirmButtonText: 'Generar certificado',
        cancelButtonText: 'Cancelar',
        inputValidator: (value) => {
          if (!value || !value.trim()) {
            return 'Debes ingresar un nombre';
          }
          return null;
        }
      });

      if (!result.isConfirmed || !result.value) return;
      this.nombreParticipante = result.value.trim().toUpperCase();
      this._moduleService.updateNameStudentModule(this.module!.id, this.nombreParticipante)
    }
    else
      this.nombreParticipante = this.module?.nombreGuardado;
    
    this.fechaGeneracion = this.obtenerFechaActual();
    this.module!.nombreGuardado = this.nombreParticipante;

    // Espera a que Angular pinte el HTML actualizado antes de capturarlo.
    setTimeout(() => {
      this.descargarPdf();
    }, 100);
  }

  private async descargarPdf(): Promise<void> {
    const certificadoElement = this.certificado.nativeElement;

    const canvas = await html2canvas(certificadoElement, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff'
    });

    const imgData = canvas.toDataURL('image/png');

    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'letter'
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);

    const nombreArchivo = this.normalizarNombreArchivo(this.nombreParticipante);
    pdf.save(`Certificado-Guia-Entorno-Clinico-${nombreArchivo}.pdf`);
  }

  private obtenerFechaActual(): string {
    const fecha = new Date();

    return fecha.toLocaleDateString('es-CO', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }

  private normalizarNombreArchivo(nombre: string): string {
    return nombre
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .toLowerCase();
  }
}

