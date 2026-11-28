import { Injectable } from '@angular/core';
import { jsPDF } from 'jspdf';

import { ContentBlock, Module, SubModule } from '../interfaces/modules.interface';

export type PdfExportStatus = (message: string) => void;

interface PdfImage {
  data: string;
  width: number;
  height: number;
}

@Injectable({ providedIn: 'root' })
export class EbookPdfExportService {
  private readonly pageWidth = 210;
  private readonly pageHeight = 297;
  private readonly marginLeft = 20;
  private readonly marginRight = 20;
  private readonly marginTop = 24;
  private readonly marginBottom = 21;
  private readonly contentWidth = this.pageWidth - this.marginLeft - this.marginRight;
  private readonly blue: [number, number, number] = [47, 111, 163];
  private readonly dark: [number, number, number] = [42, 48, 46];
  private readonly muted: [number, number, number] = [101, 111, 107];
  private readonly paleBlue: [number, number, number] = [237, 243, 248];

  private pdf!: jsPDF;
  private y = this.marginTop;

  async export(modules: Module[], updateStatus: PdfExportStatus = () => undefined): Promise<void> {
    updateStatus('Preparando el contenido del e-book...');

    // El certificado no forma parte de la guía impresa, incluso si una versión
    // antigua del servicio todavía lo entrega en la colección.
    const printableModules = modules.filter(module => !module.isCertificate);

    this.pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
      putOnlyUsedFonts: true
    });

    this.drawCover();
    this.drawTableOfContents(printableModules);

    let chapterNumber = 0;
    for (const module of printableModules) {
      if (!module.mainModule) chapterNumber += 1;
      updateStatus(`Diagramando ${module.titleNavbar || module.name}...`);
      await this.drawModule(module, chapterNumber);
    }

    updateStatus('Añadiendo encabezados y numeración...');
    this.decoratePages();
    this.pdf.setProperties({
      title: 'Guía de adaptación al entorno clínico',
      subject: 'E-book de la Maestría en Física Médica',
      author: 'Universidad Nacional de Colombia',
      creator: 'Exportador interno del e-book'
    });

    updateStatus('Descargando el PDF...');
    this.pdf.save('guia-adaptacion-entorno-clinico.pdf');
  }

  private drawCover(): void {
    this.pdf.setFillColor(...this.blue);
    this.pdf.rect(0, 0, this.pageWidth, this.pageHeight, 'F');

    this.pdf.setTextColor(255, 255, 255);
    this.pdf.setFont('helvetica', 'normal');
    this.pdf.setFontSize(10);
    this.pdf.text('MAESTRÍA EN FÍSICA MÉDICA', this.marginLeft, 42);

    this.pdf.setDrawColor(255, 255, 255);
    this.pdf.setLineWidth(0.7);
    this.pdf.line(this.marginLeft, 51, 65, 51);

    this.pdf.setFont('helvetica', 'bold');
    this.pdf.setFontSize(29);
    const title = this.pdf.splitTextToSize('Guía de adaptación al entorno clínico', 148) as string[];
    this.pdf.text(title, this.marginLeft, 82, { baseline: 'top' });

    this.pdf.setFont('helvetica', 'normal');
    this.pdf.setFontSize(11);
    const subtitle = this.pdf.splitTextToSize(
      'Documento de lectura y consulta para el acompañamiento de las prácticas clínicas.',
      145
    ) as string[];
    this.pdf.text(subtitle, this.marginLeft, 129, { baseline: 'top' });

    this.pdf.setFontSize(9);
    this.pdf.text('UNIVERSIDAD NACIONAL DE COLOMBIA', this.marginLeft, 267);
    this.pdf.text('E-BOOK', this.pageWidth - this.marginRight, 267, { align: 'right' });
  }

  private drawTableOfContents(modules: Module[]): void {
    this.addPage();
    this.writeKicker('CONTENIDO');
    this.writeHeading('Índice general', 22, 5);

    let chapterNumber = 0;
    for (const module of modules) {
      if (!module.mainModule) chapterNumber += 1;
      const label = module.mainModule ? 'Presentación' : `Capítulo ${chapterNumber}`;
      this.ensureSpace(14);
      this.writeText(label.toUpperCase(), 7.8, 'bold', this.blue, 1.5);
      this.writeText(module.titleNavbar || module.name, 11.5, 'bold', this.dark, 2.4);
      this.drawTocChildren(module.childrens, 0);
      this.y += 3;
    }
  }

  private drawTocChildren(children: SubModule[], depth: number): void {
    for (const child of children) {
      if (child.type === 'questionary') continue;
      const indent = Math.min(depth * 5, 15);
      this.writeText(`- ${child.name}`, 8.8, 'normal', this.muted, 1.2, indent);
      if (child.childrens?.length) this.drawTocChildren(child.childrens, depth + 1);
    }
  }

  private async drawModule(module: Module, chapterNumber: number): Promise<void> {
    this.addPage();
    this.writeKicker(module.mainModule ? 'PRESENTACIÓN' : `CAPÍTULO ${String(chapterNumber).padStart(2, '0')}`);
    this.writeHeading(module.titleNavbar || module.name, 22, 5);

    const coverImage = module.imageSummary || module.image;
    if (coverImage) await this.drawImage(coverImage, module.name, 74);

    if (module.contentBlocks?.length) {
      await this.drawBlocks(module.contentBlocks);
    } else if (module.text) {
      this.writeHtml(module.text);
    }

    for (const lesson of module.childrens) {
      if (lesson.type === 'questionary') continue;
      await this.drawLesson(lesson, 0);
    }
  }

  private async drawLesson(lesson: SubModule, depth: number): Promise<void> {
    if (lesson.type === 'questionary') return;
    const fontSize = depth === 0 ? 16 : 13;
    const topGap = depth === 0 ? 8 : 5;
    this.ensureSpace(fontSize + 12);
    this.y += topGap;

    if (depth === 0) {
      this.pdf.setFillColor(...this.blue);
      this.pdf.rect(this.marginLeft, this.y, 1.4, 8, 'F');
      this.writeText(lesson.name, fontSize, 'bold', this.blue, 4, 5);
    } else {
      this.writeText(lesson.name, fontSize, 'bold', this.blue, 4, depth * 4);
    }

    if (lesson.contentBlocks?.length) {
      await this.drawBlocks(lesson.contentBlocks);
    } else if (lesson.text) {
      this.writeHtml(lesson.text);
    }

    if (lesson.image) await this.drawImage(lesson.image, lesson.name, 70);
    for (const child of lesson.childrens || []) {
      await this.drawLesson(child, depth + 1);
    }
  }

  private async drawBlocks(blocks: ContentBlock[]): Promise<void> {
    for (const block of blocks) {
      switch (block.type) {
        case 'heading':
          this.y += 3;
          this.writeText(this.plainText(block.content || block.text || ''), 13, 'bold', this.blue, 3);
          break;
        case 'text':
        case 'paragraph':
          this.writeHtml(block.content || block.text || '');
          break;
        case 'list':
          for (const item of block.items || []) {
            this.writeText(`- ${this.plainText(item)}`, 9.6, 'normal', this.dark, 1.8, 3);
          }
          this.y += 1.5;
          break;
        case 'callout':
          this.drawCallout(block.content || block.text || '');
          break;
        case 'image':
          if (block.src) {
            await this.drawImage(block.src, block.caption || block.alt || block.placeholderLabel || 'Imagen', 82);
          } else {
            this.drawImagePlaceholder(block.placeholderLabel || block.caption || block.alt || 'Imagen pendiente');
          }
          break;
      }
    }
  }

  private drawCallout(html: string): void {
    const text = this.plainText(html);
    if (!text) return;
    const lines = this.pdf.splitTextToSize(text, this.contentWidth - 14) as string[];
    const lineHeight = this.lineHeight(9.5);
    const boxHeight = Math.max(15, lines.length * lineHeight + 9);
    this.ensureSpace(boxHeight + 4);

    this.pdf.setFillColor(...this.paleBlue);
    this.pdf.roundedRect(this.marginLeft, this.y, this.contentWidth, boxHeight, 1.5, 1.5, 'F');
    this.pdf.setFillColor(...this.blue);
    this.pdf.rect(this.marginLeft, this.y, 1.4, boxHeight, 'F');

    this.pdf.setFont('helvetica', 'normal');
    this.pdf.setFontSize(9.5);
    this.pdf.setTextColor(...this.dark);
    this.pdf.text(lines, this.marginLeft + 7, this.y + 5, { baseline: 'top' });
    this.y += boxHeight + 4;
  }

  private writeHtml(html: string): void {
    for (const paragraph of this.htmlParagraphs(html)) {
      this.writeText(paragraph, 9.7, 'normal', this.dark, 2.7);
    }
  }

  private htmlParagraphs(html: string): string[] {
    const container = document.createElement('div');
    container.innerHTML = html;

    container.querySelectorAll('br').forEach(node => node.replaceWith('\n'));
    container.querySelectorAll('li').forEach(node => {
      const text = (node.textContent || '').trim();
      node.textContent = `- ${text}\n`;
    });
    container.querySelectorAll('p, div, h1, h2, h3, h4, blockquote').forEach(node => {
      node.appendChild(document.createTextNode('\n'));
    });

    const text = container.textContent || '';
    return text
      .replace(/\u00a0/g, ' ')
      .split(/\n+/)
      .map(value => value.replace(/\s+/g, ' ').trim())
      .filter(Boolean);
  }

  private plainText(value: string): string {
    if (!value) return '';
    const container = document.createElement('div');
    container.innerHTML = value;
    return (container.textContent || '')
      .replace(/\u00a0/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  private writeKicker(text: string): void {
    this.writeText(text, 8, 'bold', this.blue, 2);
    this.pdf.setDrawColor(...this.blue);
    this.pdf.setLineWidth(0.55);
    this.pdf.line(this.marginLeft, this.y, this.marginLeft + 32, this.y);
    this.y += 7;
  }

  private writeHeading(text: string, size: number, gapAfter: number): void {
    this.writeText(text, size, 'bold', this.dark, gapAfter);
  }

  private writeText(
    text: string,
    fontSize: number,
    style: 'normal' | 'bold' | 'italic',
    color: [number, number, number],
    gapAfter: number,
    indent = 0
  ): void {
    const value = text.trim();
    if (!value) return;

    this.pdf.setFont('helvetica', style);
    this.pdf.setFontSize(fontSize);
    this.pdf.setTextColor(...color);
    const width = this.contentWidth - indent;
    const lines = this.pdf.splitTextToSize(value, width) as string[];
    const lineHeight = this.lineHeight(fontSize);

    for (const line of lines) {
      this.ensureSpace(lineHeight + gapAfter);
      this.pdf.text(line, this.marginLeft + indent, this.y, { baseline: 'top' });
      this.y += lineHeight;
    }
    this.y += gapAfter;
  }

  private lineHeight(fontSize: number): number {
    return fontSize * 0.3528 * 1.38;
  }

  private ensureSpace(requiredHeight: number): void {
    if (this.y + requiredHeight > this.pageHeight - this.marginBottom) this.addPage();
  }

  private addPage(): void {
    this.pdf.addPage('a4', 'portrait');
    this.y = this.marginTop;
  }

  private async drawImage(source: string, caption: string, maxHeight: number): Promise<void> {
    const image = await this.loadImage(source);
    if (!image) {
      this.drawImagePlaceholder(caption);
      return;
    }

    let width = this.contentWidth;
    let height = width * (image.height / image.width);
    if (height > maxHeight) {
      height = maxHeight;
      width = height * (image.width / image.height);
    }

    this.ensureSpace(height + (caption ? 12 : 5));
    const x = this.marginLeft + (this.contentWidth - width) / 2;
    this.pdf.addImage(image.data, 'JPEG', x, this.y, width, height, undefined, 'FAST');
    this.y += height + 3;
    if (caption) this.writeText(this.plainText(caption), 8.2, 'italic', this.muted, 3);
  }

  private drawImagePlaceholder(label: string): void {
    const height = 25;
    this.ensureSpace(height + 6);
    this.pdf.setDrawColor(...this.blue);
    this.pdf.setLineWidth(0.35);
    this.pdf.roundedRect(this.marginLeft, this.y, this.contentWidth, height, 1.5, 1.5, 'S');
    this.pdf.setFont('helvetica', 'italic');
    this.pdf.setFontSize(8.5);
    this.pdf.setTextColor(...this.muted);
    this.pdf.text(`Espacio para imagen: ${this.plainText(label)}`, this.marginLeft + 6, this.y + 12);
    this.y += height + 6;
  }

  private loadImage(source: string): Promise<PdfImage | null> {
    return new Promise(resolve => {
      const image = new Image();
      image.crossOrigin = 'anonymous';

      const timeout = window.setTimeout(() => resolve(null), 8000);
      image.onload = () => {
        window.clearTimeout(timeout);
        try {
          const maxPixels = 1600;
          const scale = Math.min(1, maxPixels / Math.max(image.naturalWidth, image.naturalHeight));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
          canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
          const context = canvas.getContext('2d');
          if (!context) return resolve(null);
          context.fillStyle = '#ffffff';
          context.fillRect(0, 0, canvas.width, canvas.height);
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          resolve({
            data: canvas.toDataURL('image/jpeg', 0.88),
            width: canvas.width,
            height: canvas.height
          });
        } catch {
          resolve(null);
        }
      };
      image.onerror = () => {
        window.clearTimeout(timeout);
        resolve(null);
      };
      image.src = this.assetPath(source);
    });
  }

  private assetPath(source: string): string {
    const value = (source || '').trim();
    if (!value) return '';
    if (/^(data:|blob:|https?:\/\/)/i.test(value)) return value;
    return value.replace(/^\.?\//, '');
  }

  private decoratePages(): void {
    const pages = this.pdf.getNumberOfPages();
    for (let page = 2; page <= pages; page += 1) {
      this.pdf.setPage(page);
      this.pdf.setDrawColor(...this.blue);
      this.pdf.setLineWidth(0.25);
      this.pdf.line(this.marginLeft, 15, this.pageWidth - this.marginRight, 15);

      this.pdf.setFont('helvetica', 'normal');
      this.pdf.setFontSize(7.5);
      this.pdf.setTextColor(...this.muted);
      this.pdf.text('GUÍA DE ADAPTACIÓN AL ENTORNO CLÍNICO', this.marginLeft, 11);
      this.pdf.text(String(page - 1), this.pageWidth - this.marginRight, this.pageHeight - 11, { align: 'right' });
      this.pdf.text('UNIVERSIDAD NACIONAL DE COLOMBIA', this.marginLeft, this.pageHeight - 11);
    }
  }
}
