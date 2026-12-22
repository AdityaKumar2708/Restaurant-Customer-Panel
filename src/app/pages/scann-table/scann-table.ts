import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ZXingScannerModule } from '@zxing/ngx-scanner';
import { BarcodeFormat } from '@zxing/library';
import { Location } from '@angular/common';

@Component({
  selector: 'app-scann-table',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ZXingScannerModule
  ],
  templateUrl: './scann-table.html',
  styleUrl: './scann-table.scss'
})
export class ScannTable implements OnInit {

  allowedFormats = [BarcodeFormat.QR_CODE];

  isMobile = false;
  cameraEnabled = false;

  tableCode = '';
  errorMessage = '';

  constructor(
    private router: Router,
    private location: Location
  ) {}

  ngOnInit(): void {
    this.detectDevice();
  }

  detectDevice(): void {
    this.isMobile =
      /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);

    if (this.isMobile) {
      this.cameraEnabled = true;
    }
  }

  goBack(): void {
    this.location.back();
  }

  onScanSuccess(result: string): void {
    this.tableCode = result;
    this.verifyTableCode();
  }

  verifyTableCode(): void {
    const code = this.tableCode.trim();

    if (!code) {
      this.errorMessage = 'Please enter a table code.';
      return;
    }

    this.errorMessage = '';

    // TODO: Verify table code from Firebase/backend

    this.router.navigate(['/menu'], {
      queryParams: {
        table: code
      }
    });
  }

}
