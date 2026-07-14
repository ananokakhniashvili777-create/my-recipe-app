import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {
  searchCategory: string = '';
  isSubmitted: boolean = false;

  recipes = [
    { title: 'ხაჭაპური', category: 'ცომეული', time: '40 წთ', image: 'https://images.unsplash.com/photo-1608039755401-742074f0548d?w=500&q=80' },
    { title: 'ხინკალი', category: 'ხორციანი', time: '60 წთ', image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=500&q=80' },
    { title: 'პიცა', category: 'იტალიური', time: '30 წთ', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80' },
    { title: 'ცეზარი', category: 'სალათი', time: '20 წთ', image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=500&q=80' },
    { title: 'ბურგერი', category: 'სწრაფი კვება', time: '25 წთ', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80' },
    { title: 'სუში', category: 'აზიური', time: '50 წთ', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&q=80' },
    { title: 'მწვადი', category: 'ხორციანი', time: '45 წთ', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&q=80' },
    { title: 'ტორტი', category: 'დესერტი', time: '90 წთ', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&q=80' }
  ];

  checkCategory() {
    this.isSubmitted = true;
  }
}