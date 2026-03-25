import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent implements OnInit {
  roles = ['Angular Developer', 'Frontend Engineer', 'UI Enthusiast'];
  text = '';
  index = 0;
  charIndex = 0;

  ngOnInit() {
    this.typeEffect();
  }

  typeEffect() {
    if (this.charIndex < this.roles[this.index].length) {
      this.text += this.roles[this.index].charAt(this.charIndex);
      this.charIndex++;
      setTimeout(() => this.typeEffect(), 100);
    } else {
      setTimeout(() => {
        this.text = '';
        this.charIndex = 0;
        this.index = (this.index + 1) % this.roles.length;
        this.typeEffect();
      }, 1500);
    }
  }
}
