import { Component } from '@angular/core';
import { CameraPreview, CameraPreviewOptions } from '@capgo/camera-preview';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  isRecording = false;

  async startCamera() {
    const opts: CameraPreviewOptions = {
      position: 'rear',
      parent: 'cameraPreview',
      className: 'cameraPreview',
      toBack: true,
      enableVideoMode: true
    };
    const response = await CameraPreview.start(opts);
    console.log("Started")
    console.info(response)
  }

  async startRecording() {
    this.isRecording = true;

    try {
      await CameraPreview.startRecordVideo({ storeToFile: false});
      console.log("startRecordVideo")
    } catch (error) {
      console.log("ERROR")
      console.error(error)
    }

  }

  async stopRecording() {
    const file = await CameraPreview.stopRecordVideo();
    console.log('Video saved:', file);
    this.isRecording = false;
  }

  async stopCamera() {
    await CameraPreview.stop();
  }
}