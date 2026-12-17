
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
interface AiTool {
  title: string;
  description: string;
  icon: string;
  status: 'available' | 'coming-soon';
  route?: string;
}
@Component({
  selector: 'app-dashboard',
 standalone: true,
  imports: [RouterLink,RouterLinkActive],
    templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {

tools: AiTool[] = [
    {
      title: 'AI Chat',
      description: 'Ask anything and get intelligent answers.',
      icon: '💬',
      status: 'available',
      route: '/chat'
    },
    {
      title: 'AI Writer',
      description: 'Create blogs, emails and professional content.',
      icon: '✍️',
      status: 'coming-soon'
    },
    {
      title: 'Coding Assistant',
      description: 'Generate, explain and debug your code.',
      icon: '💻',
      status: 'coming-soon'
    },
    {
      title: 'Document AI',
      description: 'Upload and understand your documents.',
      icon: '📄',
      status: 'coming-soon'
    },
    {
      title: 'AI Data Analyst',
      description: 'Analyze Excel and CSV files.',
      icon: '📊',
      status: 'coming-soon'
    },
    {
      title: 'AI Image Generator',
      description: 'Create images from text prompts.',
      icon: '🎨',
      status: 'coming-soon'
    }
  ];
}
