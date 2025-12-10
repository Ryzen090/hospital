import { Injectable, NgZone } from '@angular/core';
import { Observable, fromEvent, map } from 'rxjs';
// import 'jquery.facedetection';

declare const $: any;

@Injectable({
  providedIn: 'root'
})
export class ImageValidatorService {

  constructor(
    private _ngZone: NgZone
  ) {}

  private _imageWidth = 0;

  private _faceDetect(src: string): Observable<unknown> {
    return new Observable(subscriber => {
      const image = new Image();
      fromEvent(image, "load").subscribe(() => {
        this._imageWidth = image.width;
        this._ngZone.run(() => {
          $(image).faceDetection({
            complete: (faces: any) => {
              subscriber.next(faces);
              subscriber.complete();
            },
            error: (error: any) => {
              subscriber.error(error);
              subscriber.complete();
            }
          })
        });
      });
      image.src = src;
    })
  }

  validateOneFaceCenter(src: string): Observable<unknown> {
    return this._faceDetect(src).pipe(
      map((faces: any) => {
        // if (faces.length < 1) {
        //   throw new Error("face_detection.no_face");
        // }
        // if (faces.length > 1) {
        //   throw new Error("face_detection.required_one");
        // }
        // const face = faces[0];
        // const faceWidth = face.width / this._imageWidth;
        // if (faceWidth > 0.6) {
        //   throw new Error("face_detection.too_close");
        // } else if (faceWidth < 0.25){
        //   throw new Error("face_detection.too_far");
        // } else if (Math.abs(this._imageWidth - face.width - face.x - face.x) / this._imageWidth > 0.15) {
        //   throw new Error("face_detection.not_center");
        // } else {
        //   return true;
        // }

          return true;
      })
    );
  }
}
