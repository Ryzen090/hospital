import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { CoreDialogComponent } from '../components/core-dialog/core-dialog.component';
import { CoreDialogData } from '../components/core-dialog/types/core-dialog-data';
import { Observable } from 'rxjs';
import { ConfirmDialogComponent } from '../components/core-dialog/components/confirm-dialog/confirm-dialog.component';
import { PatientDialogComponent } from '../components/core-dialog/components/patient-visit/patient-dialog/patient-dialog.component';
import { NssfMemberListDialogComponent } from '../components/core-dialog/components/nssf-member-list-dialog/nssf-member-list-dialog.component';
import { ImageCropperDialogComponent } from '../components/core-dialog/components/image-cropper-dialog/image-cropper-dialog.component';
import { CameraDialogComponent } from '../components/core-dialog/components/camera-dialog/camera-dialog.component';
import { DepartmentFormDialogComponent } from '../routes/setting/routes/department/routes/department-form-dialog/department-form-dialog.component';
import { DepartmentDetailDialogComponent } from '../routes/setting/routes/department/routes/department-detail-dialog/department-detail-dialog.component';
import { PatientExistedDialogComponent } from '../components/core-dialog/components/patient-visit/patient-existed-dialog/patient-existed-dialog.component';
import { ServicesFormDialogComponent } from '../routes/setting/routes/manage-services/routes/services-form-dialog/services-form-dialog.component';
import { ServicesDetailDialogComponent } from '../routes/setting/routes/manage-services/routes/services-detail-dialog/services-detail-dialog.component';
import { SampleColllectionFormComponent } from '../components/core-dialog/components/sample-colllection-form/sample-colllection-form.component';
import { RadiologyPrecedureFormComponent } from '../components/core-dialog/components/radiology-precedure-form/radiology-precedure-form.component';
import { ImageDisplayComponent } from '../components/image-display/image-display.component';
import { ConsultantPrecedureDialogComponent } from '../routes/consultation/patient-visit/routes/detail/components/consultant-precedure-dialog/consultant-precedure-dialog.component';
import { ConsultantRadiologyResultComponent } from '../routes/consultation/patient-visit/routes/detail/components/consultant-radiology-result/consultant-radiology-result.component';
import { ConsultantPathologyResultComponent } from '../routes/consultation/patient-visit/routes/detail/components/consultant-pathology-result/consultant-pathology-result.component';
import { BuldingFormComponent } from '../routes/setting/routes/facility-structure/routes/building-component/bulding-form/bulding-form.component';

@Injectable({
    providedIn: 'root',
})
export class DialogService {
    constructor(private dialog: MatDialog) {}

    openConfirmDialog<T>(componentData?: T): Observable<any> {
        const dialogData: CoreDialogData<T> = {
            component: ConfirmDialogComponent,
            title: 'dialog.confirmation',
            componentData,
        };

        return this.dialog.open<CoreDialogComponent<T>, CoreDialogData<T>>(
                CoreDialogComponent<T>,
                {
                    minWidth: '500px',
                    disableClose: true,
                    autoFocus: false,
                    data: dialogData,
                }
            )
            .afterClosed();
    }

    openPatientListDialog<T>(componentData?: T): Observable<any> {
        const dialogData: CoreDialogData<T> = {
            component: PatientDialogComponent,
            title: 'dialog.choose_patient',
            componentData,
        };

        return this.dialog.open<CoreDialogComponent<T>, CoreDialogData<T>>(
                CoreDialogComponent<T>,
                {
                    minWidth: '65vw',
                    maxWidth: '85vw',
                    disableClose: true,
                    autoFocus: false,
                    data: dialogData,
                }
            )
            .afterClosed();
    }

    openNssfMemberListDialog<T>(componentData?: T): Observable<any> {
        const dialogData: CoreDialogData<T> = {
            component: NssfMemberListDialogComponent,
            title: 'Nssf Member',
            componentData,
        };

        return this.dialog
            .open<CoreDialogComponent<T>, CoreDialogData<T>>(
                CoreDialogComponent<T>,
                {
                    minWidth: '65vw',
                    maxWidth: '85vw',
                    disableClose: true,
                    autoFocus: false,
                    data: dialogData,
                }
            )
            .afterClosed();
    }

    openImageCropperDialog<T>(componentData?: T): Observable<any> {
        const dialogData: CoreDialogData<T> = {
            component: ImageCropperDialogComponent,
            title: 'Crop Image',
            componentData,
        };

        return this.dialog
            .open<CoreDialogComponent<T>, CoreDialogData<T>>(
                CoreDialogComponent<T>,
                {
                    disableClose: true,
                    autoFocus: false,
                    width: '800px',
                    data: dialogData,
                }
            )
            .afterClosed();
    }

    openCameraDialog<T>(componentData?: T): Observable<any> {
        const dialogData: CoreDialogData<T> = {
            component: CameraDialogComponent,
            title: 'Camera',
            componentData,
        };

        return this.dialog
            .open<CoreDialogComponent<T>, CoreDialogData<T>>(
                CoreDialogComponent<T>,
                {
                    width: '998px',
                    disableClose: true,
                    autoFocus: false,
                    data: dialogData,
                }
            )
            .afterClosed();
    }

    openCreateDepartmentDialog<T>(
        isDetailView: boolean,
        componentData?: T
    ): Observable<T | undefined> {
        const dialogData: CoreDialogData<T> = {
            component: isDetailView
                ? DepartmentDetailDialogComponent
                : DepartmentFormDialogComponent,
            title: isDetailView
                ? 'dialog.department_detail'
                : componentData
                ? 'dialog.update_department'
                : 'dialog.add_department',
            componentData,
        };

        return this.dialog
            .open<CoreDialogComponent<T>, CoreDialogData<T>>(
                CoreDialogComponent<T>,
                {
                    disableClose: true,
                    autoFocus: false,
                    data: dialogData,
                }
            )
            .afterClosed();
    }

    openExistedPatientDialog<T>(componentData?: T): Observable<any> {
        const dialogData: CoreDialogData<T> = {
            component: PatientExistedDialogComponent,
            title: 'Existing Visit',
            componentData,
        };

        return this.dialog
            .open<CoreDialogComponent<T>, CoreDialogData<T>>(
                CoreDialogComponent<T>,
                {
                    minWidth: '65vw',
                    maxWidth: '85vw',
                    disableClose: true,
                    autoFocus: false,
                    data: dialogData,
                }
            )
            .afterClosed();
    }

    openCreateServiceDialog<T>(
        isDetailView: boolean,
        componentData?: T
    ): Observable<T | undefined> {
        const dialogData: CoreDialogData<T> = {
            component: isDetailView
                ? ServicesDetailDialogComponent
                : ServicesFormDialogComponent,
            title: isDetailView
                ? 'dialog.service_detail'
                : componentData
                ? 'dialog.update_service'
                : 'dialog.create_service',
            componentData,
        };

        return this.dialog
            .open<CoreDialogComponent<T>, CoreDialogData<T>>(
                CoreDialogComponent<T>,
                {
                    disableClose: false,
                    autoFocus: false,
                    data: dialogData,
                }
            )
            .afterClosed();
    }

    openSampleCollectionForm<T>(componentData?: T): Observable<any> {
        const dialogData: CoreDialogData<T> = {
            component: SampleColllectionFormComponent,
            title: 'dialog.investigation_procedure',
            componentData,
        };

        return this.dialog
            .open<CoreDialogComponent<T>, CoreDialogData<T>>(
                CoreDialogComponent<T>,
                {
                    minWidth: '65vw',
                    maxWidth: '85vw',
                    disableClose: true,
                    autoFocus: false,
                    data: dialogData,
                }
            )
            .afterClosed();
    }

    openRadiologyPrecedureForm<T>(componentData?: T): Observable<any> {
        const dialogData: CoreDialogData<T> = {
            component: RadiologyPrecedureFormComponent,
            title: 'dialog.investigation_procedure',
            componentData,
        };

        return this.dialog
            .open<CoreDialogComponent<T>, CoreDialogData<T>>(
                CoreDialogComponent<T>,
                {
                    minWidth: '65vw',
                    maxWidth: '85vw',
                    disableClose: true,
                    autoFocus: false,
                    data: dialogData,
                }
            )
            .afterClosed();
    }

    previewImageDialog<T>(componentData?: T): Observable<any> {
        const dialogData: CoreDialogData<T> = {
            component: ImageDisplayComponent,
            title: 'Preview',
            componentData,
        };

        return this.dialog
            .open<CoreDialogComponent<T>, CoreDialogData<T>>(
                CoreDialogComponent<T>,
                {
                    minWidth: '65vw',
                    maxWidth: '85vw',
                    disableClose: true,
                    autoFocus: false,
                    data: dialogData,
                }
            )
            .afterClosed();
    }

    openConsultantPrecedureForm<T>(componentData?: T): Observable<any> {
        const dialogData: CoreDialogData<T> = {
            component: ConsultantPrecedureDialogComponent,
            title: 'dialog.investigation_procedure',
            componentData,
        };

        return this.dialog
            .open<CoreDialogComponent<T>, CoreDialogData<T>>(
                CoreDialogComponent<T>,
                {
                    // minWidth: '1200px',
                    minWidth: '65vw',
                    maxWidth: '85vw',
                    disableClose: true,
                    autoFocus: false,
                    data: dialogData,
                }
            )
            .afterClosed();
    }

    openConsultantRadiologyResult<T>(componentData?: T): Observable<any> {
        const dialogData: CoreDialogData<T> = {
            component: ConsultantRadiologyResultComponent,
            title: 'dialog.investigation_procedure',
            componentData,
        };

        return this.dialog
            .open<CoreDialogComponent<T>, CoreDialogData<T>>(
                CoreDialogComponent<T>,
                {
                    minWidth: '65vw',
                    maxWidth: '85vw',
                    disableClose: true,
                    autoFocus: false,
                    data: dialogData,
                }
            )
            .afterClosed();
    }

    openConsultantPathologyResult<T>(componentData?: T): Observable<any> {
        const dialogData: CoreDialogData<T> = {
            component: ConsultantPathologyResultComponent,
            title: 'dialog.investigation_procedure',
            componentData,
        };

        return this.dialog
            .open<CoreDialogComponent<T>, CoreDialogData<T>>(
                CoreDialogComponent<T>,
                {
                    minWidth: '65vw',
                    maxWidth: '85vw',
                    disableClose: true,
                    autoFocus: false,
                    data: dialogData,
                }
            )
            .afterClosed();
    }

    openFacilityBuildingForm<T>(componentData?: T): Observable<any> {
        const dialogData: CoreDialogData<T> = {
            component: BuldingFormComponent,
            title: 'dialog.create_building',
            componentData,
        };

        return this.dialog
            .open<CoreDialogComponent<T>, CoreDialogData<T>>(
                CoreDialogComponent<T>,
                {
                    minWidth: '65vw',
                    maxWidth: '85vw',
                    disableClose: true,
                    autoFocus: false,
                    data: dialogData,
                }
            )
            .afterClosed();
    }

    openAdmissionDialog<T>(componentData?: T): Observable<any> {
        const dialogData: CoreDialogData<T> = {
            component: ConfirmDialogComponent,
            title: 'dialog.add_to_admission',
            componentData,
        };

        return this.dialog
            .open<CoreDialogComponent<T>, CoreDialogData<T>>(
                CoreDialogComponent<T>,
                {
                    width: '800px',
                    disableClose: true,
                    autoFocus: false,
                    data: dialogData,
                }
            )
            .afterClosed();
    }
}
