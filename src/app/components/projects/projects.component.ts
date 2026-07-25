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
      title: 'Portfolio Website',

      category: 'Personal Project',

      description:
        'A responsive full-stack portfolio website showcasing my skills, experience, projects, resume, and contact information with a modern UI.',

      technologies: [
        'Angular 18',
        'ASP.NET Core',
        'REST API',
        'TypeScript',
        'SCSS',
        'Render',
        'Vercel'
      ],

      github: 'https://github.com/YourGitHubUserName/Portfolio',

      demo: 'https://your-portfolio.vercel.app'
    },

    {
      title: 'Employee Management System',

      category: 'Personal Project',

      description:
        'A full-stack employee management system featuring employee records management, CRUD operations, authentication, and responsive UI.',

      technologies: [
        'Angular',
        'ASP.NET Core',
        'C#',
        'SQL Server',
        'REST API',
        'Entity Framework Core'
      ],

      github: 'https://github.com/YourGitHubUserName/EmployeeManagement',

      demo: ''
    },

    {
      title: 'InsuranceBanao - Health Insurance Platform',

      category: 'Client Project',

      description:
        'Worked on developing and enhancing a health insurance platform by implementing new features, fixing production issues, integrating APIs, and improving customer workflows.',

      technologies: [
        'Angular',
        'ASP.NET Core',
        'C#',
        'SQL Server',
        'REST API',
        'Entity Framework Core'
      ],

      github: '',

      demo: 'https://uathealth.insurancebanao.com/'
    }

  ];

}