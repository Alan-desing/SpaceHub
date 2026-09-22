import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Mission, MissionStatus } from '../../core/models/mission.model';

@Component({
  selector: 'app-mission-form-dialog',
  templateUrl: './mission-form-dialog.component.html',
  styleUrl: './mission-form-dialog.component.scss'
})
export class MissionFormDialogComponent implements OnInit {
  missionForm!: FormGroup;
  isEditMode = false;

  statuses: MissionStatus[] = ['Activa', 'Completada', 'Fallida'];

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<MissionFormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Mission | null
  ) {}

  ngOnInit(): void {
    this.isEditMode = !!this.data;

    this.missionForm = this.fb.group({
      name: [this.data?.name || '', [Validators.required, Validators.minLength(3)]],
      code: [this.data?.code || '', [Validators.required]],
      status: [this.data?.status || 'Activa', [Validators.required]],
      progress: [this.data?.progress ?? 0, [Validators.required, Validators.min(0), Validators.max(100)]],
      launchDate: [this.data?.launchDate || new Date().toISOString().substring(0, 10), [Validators.required]],
      crewCount: [this.data?.crewCount ?? 0, [Validators.required, Validators.min(0)]],
      orbitType: [this.data?.orbitType || 'Órbita Baja Terrestre (LEO)', [Validators.required]],
      description: [this.data?.description || '', [Validators.required, Validators.minLength(10)]]
    });
  }

  onSubmit(): void {
    if (this.missionForm.invalid) return;
    this.dialogRef.close(this.missionForm.value);
  }

  onCancel(): void {
    this.dialogRef.close(null);
  }
}
