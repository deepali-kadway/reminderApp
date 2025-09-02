import { Component } from '@angular/core';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: false,
})
export class Tab3Page {
  constructor(private alertController: AlertController) {}

  async showReminderAlert(date: string) {
    let message = '';

    switch (date) {
      case '2025-09-05':
        message =
          "Doctor appointment at 10:00 AM. Don't forget to bring your insurance card!";
        break;
      case '2025-09-12':
        message =
          'Team meeting at 2:00 PM. Review project status before the meeting.';
        break;
      case '2025-09-18':
        message =
          'Birthday party for Sarah at 6:00 PM. Buy a gift and prepare for the celebration!';
        break;
      case '2025-09-25':
        message =
          'Car maintenance appointment at 9:00 AM. Oil change and tire rotation scheduled.';
        break;
      case '2025-10-01':
        message =
          'Monthly budget review. Analyze expenses and plan for next month.';
        break;
      default:
        message = 'You have a reminder set for this date.';
    }

    // creating alert box using alertController
    const alert = await this.alertController.create({
      header: 'Reminder',
      subHeader: date,
      message: message,
      buttons: ['OK'],
    });

    await alert.present();    // show alert dialog on screen
  }
}
