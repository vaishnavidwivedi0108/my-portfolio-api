import { Component } from '@angular/core';
import { Project } from '../../models/Project';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})


export class ProjectsComponent {


  projects: Project[] = [

    {
  title: 'InsuranceBanao - Health Insurance Platform',

  description:
  'A health insurance web application developed to simplify insurance processes, customer journeys, policy management, and digital workflows.',

  technologies: [
    'Angular',
    'ASP.NET Core',
    'C#',
    'SQL Server',
    'REST API',
    'Entity Framework Core'
  ],

  github: '#',

  demo: 'https://uathealth.insurancebanao.com/'
}



  ];


}