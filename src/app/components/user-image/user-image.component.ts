import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { UserAdminService } from '../../services/user-admin.service';
import { environment } from '../../../environments/environment';
import { StaticFilePipe } from "../../pipes/static-file.pipe";
import { SafePipe } from '../../pipes/safe.pipe';


@Component({
  selector: 'app-user-image',
  templateUrl: './user-image.component.html',
  styleUrls: ['./user-image.component.scss'],
  imports: [],
  providers: [SafePipe]
})
export class UserImageComponent implements OnInit, OnChanges {
  @Input() width!: number;
  @Input() height!: number;
  @Input() avatarId?: string;
  @Input() alt?: string;

  resource: SafeResourceUrl;

  private __url?: string;

  constructor(
    private domSanitizer: DomSanitizer,
    // private userService: UserAdminService,
  ) {
    this.resource = this.domSanitizer.bypassSecurityTrustResourceUrl(environment.DEFAULT_USER_IMAGE);
  }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
      if (changes['avatarId']) {
      this.loadImage();
    }
  }

  loadImage(): void {
    if (this.avatarId) {
      this.__url = `${environment.api_url}/shared/file-data/download/${this.avatarId}`;
      this.resource = this.domSanitizer.bypassSecurityTrustResourceUrl(this.__url);
    } else {
      this.__url = environment.DEFAULT_USER_IMAGE;
      this.resource = this.domSanitizer.bypassSecurityTrustResourceUrl(this.__url);
    }
  }

  revokeurl(): void {
    URL.revokeObjectURL(this.__url!);
  }

  onError(): void {
    URL.revokeObjectURL(this.__url!);
    this.__url = '/images/default_profile.png';
    this.resource = this.domSanitizer.bypassSecurityTrustResourceUrl(this.__url);
  }
}
