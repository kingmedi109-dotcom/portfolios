# Portfolio - Mohamed Ibramsha

A modern, colorful portfolio website for a Python Full Stack Developer built with HTML, CSS, and JavaScript.

## Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Colorful Modern UI**: Vibrant gradients and eye-catching design
- **Password-Protected Admin Mode**: Edit content directly on the page with password protection
- **Smooth Animations**: Engaging scroll animations and hover effects
- **Contact Form**: Interactive contact form for visitors

## Sections

1. **Home**: Hero section with introduction
2. **About**: Personal information including:
   - Name: Mohamed Ibramsha
   - Email: ibramsha122003@gmail.com
   - Phone: 9965839250
   - Degree: MSc Computer Science
   - Final Year Project: AI Traffic Management System
   - LinkedIn ID (editable)
3. **Skills**: Technical and soft skills displayed with colorful badges
4. **Projects**: Showcase of projects including the AI Traffic Management System
5. **Contact**: Contact information and contact form

## Getting Started

1. Open `index.html` in a web browser
2. No build process or installation required - it's a static website

## Admin/Edit Mode

To edit content on the website:

1. Click the "Admin" button in the navigation bar
2. Enter the password: `786`
3. Once in edit mode, click on any editable content to modify it
4. Changes are automatically saved to browser localStorage
5. Click "Exit Edit" to disable edit mode

### Editable Content

The following content can be edited in admin mode:
- Hero section text (title, subtitle, description)
- About section information
- LinkedIn ID (updates in both About and Contact sections)
- Skills (can be modified)
- Project descriptions
- Any element marked with `data-editable="true"`

### Manual Upload Features

#### Adding Skills

1. Enter admin mode (password: `786`)
2. Click the "Add Skill" button in the Skills section
3. Fill in the form:
   - **Skill Name**: Enter the name of the skill (e.g., "Node.js")
   - **Skill Category**: Choose "Frontend Skills", "Backend Skills", or "Other Skills"
   - **Icon Class**: Enter Font Awesome icon class (e.g., "fab fa-node-js")
     - Visit [Font Awesome Icons](https://fontawesome.com/icons) to find icon names
4. Click "Add Skill"
5. The skill will appear immediately and be saved automatically

#### Adding Projects

1. Enter admin mode (password: `786`)
2. Click the "Add Project" button in the Projects section
3. Fill in the form:
   - **Project Title**: Name of your project
   - **Project Type**: Type of project (e.g., "Personal Project", "Client Work")
   - **Description**: Detailed description of the project
   - **Icon Class**: Font Awesome icon class (e.g., "fas fa-shopping-cart")
   - **Technologies**: Comma-separated list (e.g., "React, Node.js, MongoDB")
4. Click "Add Project"
5. The project will appear immediately and be saved automatically

#### Deleting Skills/Projects

- In admin mode, a delete button (×) appears on each skill and project
- Click the delete button to remove an item
- Confirm the deletion when prompted
- Deletions are saved automatically

**Note**: Manually added skills and projects are saved to browser localStorage and will persist across page reloads. Original skills and projects can also be deleted, but they will return if you clear your browser's localStorage.

## Manual Editing

If you prefer to edit the HTML directly:

### Personal Information

Edit the following in `index.html`:

- **Name**: Search for "Mohamed Ibramsha" and replace
- **Email**: Search for "ibramsha122003@gmail.com" and replace
- **Phone**: Search for "9965839250" and replace
- **LinkedIn ID**: Search for "Add LinkedIn ID" and replace with your LinkedIn profile URL or username

### Skills

Skills are located in the Skills section. To add/remove skills:

1. Find the `.skills-grid` div
2. Add or remove `.skill-item` divs
3. Update the icon class (using Font Awesome icons)
4. Update the skill name

Example skill item:
```html
<div class="skill-item" data-editable="true" data-skill="Skill Name">
    <i class="fab fa-icon-name"></i>
    <span>Skill Name</span>
</div>
```

### Projects

To add new projects:

1. Find the `.projects-grid` div in the Projects section
2. Copy an existing `.project-card` div
3. Modify the content:
   - Change the icon
   - Update the project title
   - Update the description
   - Modify the tech tags

### Colors

The color scheme is defined in `styles.css` using CSS variables in the `:root` selector. To change colors:

1. Open `styles.css`
2. Find the `:root` section at the top
3. Modify the color variables:
   - `--primary-color`: Main brand color
   - `--secondary-color`: Secondary brand color
   - `--accent-color`: Accent color
   - Gradient variables: `--gradient-1` through `--gradient-5`

### Password

To change the admin password:

1. Open `script.js`
2. Find the line: `const ADMIN_PASSWORD = '786';`
3. Change the password value

## File Structure

```
portfolio/
├── index.html      # Main HTML file
├── styles.css      # All styling
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Technologies Used

- HTML5
- CSS3 (with CSS Variables, Flexbox, Grid)
- JavaScript (Vanilla JS)
- Font Awesome Icons

## Notes

- Data is saved to browser localStorage when using edit mode
- The contact form currently shows an alert - integrate with a backend service for actual email functionality
- All animations and effects are CSS-based for optimal performance

## License

Personal portfolio project - All rights reserved.

---

**Developer**: Mohamed Ibramsha  
**Email**: ibramsha122003@gmail.com  
**Phone**: 9965839250

