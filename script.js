// Password for admin access
const ADMIN_PASSWORD = '786';
let isEditMode = false;

// DOM Elements
const adminBtn = document.getElementById('adminBtn');
const passwordModal = document.getElementById('passwordModal');
const passwordInput = document.getElementById('passwordInput');
const submitPassword = document.getElementById('submitPassword');
const closeModal = document.querySelector('.close');
const passwordError = document.getElementById('passwordError');
const editModeIndicator = document.getElementById('editModeIndicator');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeNavigation();
    initializeEditMode();
    initializeContactForm();
    initializeSmoothScroll();
    initializeSkillsAndProjects();
    loadSavedData();
    loadSkillsAndProjects();
});

// Navigation
function initializeNavigation() {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// Smooth Scroll
function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Admin/Edit Mode
function initializeEditMode() {
    adminBtn.addEventListener('click', () => {
        if (!isEditMode) {
            passwordModal.style.display = 'block';
            passwordInput.focus();
        } else {
            disableEditMode();
        }
    });

    submitPassword.addEventListener('click', () => {
        checkPassword();
    });

    closeModal.addEventListener('click', () => {
        passwordModal.style.display = 'none';
        passwordInput.value = '';
        passwordError.style.display = 'none';
    });

    passwordInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            checkPassword();
        }
    });

    window.addEventListener('click', (e) => {
        if (e.target === passwordModal) {
            passwordModal.style.display = 'none';
            passwordInput.value = '';
            passwordError.style.display = 'none';
        }
    });
}

function checkPassword() {
    const enteredPassword = passwordInput.value;
    
    if (enteredPassword === ADMIN_PASSWORD) {
        enableEditMode();
        passwordModal.style.display = 'none';
        passwordInput.value = '';
        passwordError.style.display = 'none';
    } else {
        passwordError.textContent = 'Incorrect password. Please try again.';
        passwordError.style.display = 'block';
        passwordInput.value = '';
        passwordInput.focus();
    }
}

function enableEditMode() {
    isEditMode = true;
    adminBtn.innerHTML = '<i class="fas fa-unlock"></i> Exit Edit';
    adminBtn.style.background = 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)';
    editModeIndicator.style.display = 'block';

    // Show add buttons
    document.getElementById('addSkillBtnContainer').style.display = 'block';
    document.getElementById('addProjectBtnContainer').style.display = 'block';

    // Add delete buttons to skills and projects
    addDeleteButtons();

    // Make all editable elements contenteditable
    document.querySelectorAll('[data-editable="true"]').forEach(element => {
        element.setAttribute('contenteditable', 'true');
        element.classList.add('editing');
        
        // Add click handler to show editing hint
        element.addEventListener('click', function() {
            if (isEditMode) {
                this.focus();
            }
        });

        // Save on blur
        element.addEventListener('blur', function() {
            saveData();
        });
    });

    // Special handling for LinkedIn ID
    const linkedinElements = document.querySelectorAll('#linkedinId, #linkedinContact');
    linkedinElements.forEach(el => {
        el.setAttribute('contenteditable', 'true');
        el.classList.add('editing');
        el.addEventListener('blur', function() {
            // Sync both LinkedIn elements
            const value = this.textContent;
            linkedinElements.forEach(e => {
                if (e !== this) {
                    e.textContent = value;
                }
            });
            saveData();
        });
    });

    // Show profile picture change button
    const changeProfilePicBtn = document.getElementById('changeProfilePic');
    if (changeProfilePicBtn) {
        changeProfilePicBtn.style.display = 'block';
        changeProfilePicBtn.addEventListener('click', () => {
            showProfilePicModal();
        });
    }
}

function disableEditMode() {
    isEditMode = false;
    adminBtn.innerHTML = '<i class="fas fa-lock"></i> Admin';
    adminBtn.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    editModeIndicator.style.display = 'none';

    // Hide add buttons
    document.getElementById('addSkillBtnContainer').style.display = 'none';
    document.getElementById('addProjectBtnContainer').style.display = 'none';

    // Remove delete buttons
    removeDeleteButtons();

    // Remove contenteditable from all elements
    document.querySelectorAll('[data-editable="true"]').forEach(element => {
        element.removeAttribute('contenteditable');
        element.classList.remove('editing');
    });

    document.querySelectorAll('#linkedinId, #linkedinContact').forEach(el => {
        el.removeAttribute('contenteditable');
        el.classList.remove('editing');
    });

    // Hide profile picture change button
    const changeProfilePicBtn = document.getElementById('changeProfilePic');
    if (changeProfilePicBtn) {
        changeProfilePicBtn.style.display = 'none';
    }

    saveData();
}

// Save/Load Data
function saveData() {
    const data = {
        linkedinId: document.getElementById('linkedinId').textContent,
        linkedinContact: document.getElementById('linkedinContact').textContent
    };

    // Save all editable content
    document.querySelectorAll('[data-editable="true"]').forEach(element => {
        const key = element.id || element.getAttribute('data-key') || 
                   (element.tagName === 'SPAN' ? element.parentElement.id : null);
        if (key) {
            data[key] = element.textContent;
        }
    });

    localStorage.setItem('portfolioData', JSON.stringify(data));
}

function loadSavedData() {
    const savedData = localStorage.getItem('portfolioData');
    if (savedData) {
        try {
            const data = JSON.parse(savedData);
            if (data.linkedinId) {
                document.getElementById('linkedinId').textContent = data.linkedinId;
            }
            if (data.linkedinContact) {
                document.getElementById('linkedinContact').textContent = data.linkedinContact;
            }
            if (data.profilePicture) {
                const profilePic = document.getElementById('profilePicture');
                if (profilePic) {
                    profilePic.src = data.profilePicture;
                }
            }
        } catch (e) {
            console.error('Error loading saved data:', e);
        }
    }
}

// Contact Form
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // Simulate form submission
        alert(`Thank you ${name}! Your message has been received. I'll get back to you at ${email} soon.`);
        
        // Reset form
        contactForm.reset();
        
        // In a real application, you would send this data to a server
        // For now, we'll just show an alert
    });
}

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Initialize animations
function initializeAnimations() {
    const animatedElements = document.querySelectorAll('.info-item, .skill-item, .project-card, .contact-item');
    animatedElements.forEach(el => {
        if (!el.style.opacity || el.style.opacity === '0') {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        }
    });
}

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    initializeAnimations();
});

// Prevent accidental navigation when editing
document.addEventListener('keydown', (e) => {
    if (isEditMode && e.key === 'Escape') {
        disableEditMode();
    }
});

// Skills and Projects Management
function initializeSkillsAndProjects() {
    // Skill modal handlers
    const showAddSkillModal = document.getElementById('showAddSkillModal');
    const addSkillModal = document.getElementById('addSkillModal');
    const closeSkillModal = document.querySelector('.close-skill-modal');
    const addSkillBtn = document.getElementById('addSkillBtn');

    if (showAddSkillModal) {
        showAddSkillModal.addEventListener('click', () => {
            addSkillModal.style.display = 'block';
        });
    }

    if (closeSkillModal) {
        closeSkillModal.addEventListener('click', () => {
            addSkillModal.style.display = 'none';
            clearSkillForm();
        });
    }

    if (addSkillBtn) {
        addSkillBtn.addEventListener('click', addNewSkill);
    }

    window.addEventListener('click', (e) => {
        if (e.target === addSkillModal) {
            addSkillModal.style.display = 'none';
            clearSkillForm();
        }
    });

    // Project modal handlers
    const showAddProjectModal = document.getElementById('showAddProjectModal');
    const addProjectModal = document.getElementById('addProjectModal');
    const closeProjectModal = document.querySelector('.close-project-modal');
    const addProjectBtn = document.getElementById('addProjectBtn');

    if (showAddProjectModal) {
        showAddProjectModal.addEventListener('click', () => {
            addProjectModal.style.display = 'block';
        });
    }

    if (closeProjectModal) {
        closeProjectModal.addEventListener('click', () => {
            addProjectModal.style.display = 'none';
            clearProjectForm();
        });
    }

    if (addProjectBtn) {
        addProjectBtn.addEventListener('click', addNewProject);
    }

    window.addEventListener('click', (e) => {
        if (e.target === addProjectModal) {
            addProjectModal.style.display = 'none';
            clearProjectForm();
        }
    });

    // Profile picture modal handlers
    const profilePicModal = document.getElementById('profilePicModal');
    const closeProfileModal = document.querySelector('.close-profile-modal');
    const saveProfilePicBtn = document.getElementById('saveProfilePic');
    const profilePicFile = document.getElementById('profilePicFile');

    if (closeProfileModal) {
        closeProfileModal.addEventListener('click', () => {
            profilePicModal.style.display = 'none';
            clearProfilePicForm();
        });
    }

    if (saveProfilePicBtn) {
        saveProfilePicBtn.addEventListener('click', saveProfilePicture);
    }

    if (profilePicFile) {
        profilePicFile.addEventListener('change', handleFileSelect);
    }

    window.addEventListener('click', (e) => {
        if (e.target === profilePicModal) {
            profilePicModal.style.display = 'none';
            clearProfilePicForm();
        }
    });
}

function showProfilePicModal() {
    const profilePicModal = document.getElementById('profilePicModal');
    if (profilePicModal) {
        profilePicModal.style.display = 'block';
        const currentPic = document.getElementById('profilePicture');
        if (currentPic && currentPic.src) {
            document.getElementById('profilePicUrl').value = currentPic.src;
        }
    }
}

function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file) {
        if (file.size > 5 * 1024 * 1024) { // 5MB limit
            document.getElementById('profilePicError').textContent = 'File size must be less than 5MB';
            document.getElementById('profilePicError').style.display = 'block';
            return;
        }

        const reader = new FileReader();
        reader.onload = function(event) {
            const dataUrl = event.target.result;
            document.getElementById('profilePicUrl').value = dataUrl;
            document.getElementById('profilePicError').style.display = 'none';
        };
        reader.onerror = function() {
            document.getElementById('profilePicError').textContent = 'Error reading file';
            document.getElementById('profilePicError').style.display = 'block';
        };
        reader.readAsDataURL(file);
    }
}

function saveProfilePicture() {
    const imageUrl = document.getElementById('profilePicUrl').value.trim();
    const profilePicError = document.getElementById('profilePicError');

    if (!imageUrl) {
        profilePicError.textContent = 'Please upload an image or enter an image URL';
        profilePicError.style.display = 'block';
        return;
    }

    const profilePic = document.getElementById('profilePicture');
    if (profilePic) {
        profilePic.src = imageUrl;
        saveData();
        document.getElementById('profilePicModal').style.display = 'none';
        clearProfilePicForm();
    }
}

function clearProfilePicForm() {
    document.getElementById('profilePicFile').value = '';
    document.getElementById('profilePicUrl').value = '';
    document.getElementById('profilePicError').style.display = 'none';
}

function addNewSkill() {
    const skillName = document.getElementById('skillName').value.trim();
    const skillCategory = document.getElementById('skillCategory').value;
    const skillIcon = document.getElementById('skillIcon').value.trim();
    const skillError = document.getElementById('skillError');

    if (!skillName || !skillIcon) {
        skillError.textContent = 'Please fill in all fields';
        skillError.style.display = 'block';
        return;
    }

    // Check if skill already exists
    const existingSkills = Array.from(document.querySelectorAll('.skill-item span')).map(s => s.textContent.trim());
    if (existingSkills.includes(skillName)) {
        skillError.textContent = 'This skill already exists';
        skillError.style.display = 'block';
        return;
    }

    // Create skill element
    const skillItem = document.createElement('div');
    skillItem.className = 'skill-item';
    skillItem.setAttribute('data-editable', 'true');
    skillItem.setAttribute('data-skill', skillName);
    skillItem.setAttribute('data-skill-id', Date.now().toString());
    
    // Check if skillIcon is an image URL or icon class
    const isImage = skillIcon.startsWith('http') || skillIcon.startsWith('https') || skillIcon.startsWith('/');
    
    if (isImage) {
        skillItem.innerHTML = `
            <img src="${skillIcon}" alt="${skillName}" class="skill-image">
            <span>${skillName}</span>
        `;
    } else {
        skillItem.innerHTML = `
            <i class="${skillIcon}"></i>
            <span>${skillName}</span>
        `;
    }

    // Add to appropriate grid
    let targetGrid;
    if (skillCategory === 'frontend') {
        targetGrid = document.getElementById('frontendSkillsGrid');
    } else if (skillCategory === 'backend') {
        targetGrid = document.getElementById('backendSkillsGrid');
    } else if (skillCategory === 'editing') {
        targetGrid = document.getElementById('editingSkillsGrid');
    } else if (skillCategory === 'design') {
        targetGrid = document.getElementById('designSkillsGrid');
    } else {
        targetGrid = document.getElementById('otherSkillsGrid');
    }
    
    targetGrid.appendChild(skillItem);

    // Add delete button if in edit mode
    if (isEditMode) {
        addDeleteButtonToSkill(skillItem);
    }

    // Make editable if in edit mode
    if (isEditMode) {
        skillItem.setAttribute('contenteditable', 'true');
        skillItem.classList.add('editing');
    }

    // Save to localStorage
    saveSkillsAndProjects();

    // Close modal and clear form
    document.getElementById('addSkillModal').style.display = 'none';
    clearSkillForm();

    // Re-initialize animations
    skillItem.style.opacity = '0';
    skillItem.style.transform = 'translateY(20px)';
    skillItem.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(skillItem);
    setTimeout(() => {
        skillItem.style.opacity = '1';
        skillItem.style.transform = 'translateY(0)';
    }, 100);
}

function addNewProject() {
    const projectTitle = document.getElementById('projectTitle').value.trim();
    const projectType = document.getElementById('projectType').value.trim();
    const projectDescription = document.getElementById('projectDescription').value.trim();
    const projectIcon = document.getElementById('projectIcon').value.trim();
    const projectTech = document.getElementById('projectTech').value.trim();
    const projectError = document.getElementById('projectError');

    if (!projectTitle || !projectType || !projectDescription || !projectIcon || !projectTech) {
        projectError.textContent = 'Please fill in all fields';
        projectError.style.display = 'block';
        return;
    }

    // Create project element
    const projectCard = document.createElement('div');
    projectCard.className = 'project-card';
    projectCard.setAttribute('data-editable', 'true');
    projectCard.setAttribute('data-project-id', Date.now().toString());

    const techTags = projectTech.split(',').map(tech => tech.trim()).filter(tech => tech);
    const techTagsHTML = techTags.map(tech => `<span class="tech-tag">${tech}</span>`).join('');

    projectCard.innerHTML = `
        <div class="project-icon">
            <i class="${projectIcon}"></i>
        </div>
        <h3>${projectTitle}</h3>
        <p class="project-type">${projectType}</p>
        <p class="project-description">${projectDescription}</p>
        <div class="project-tech">
            ${techTagsHTML}
        </div>
    `;

    // Add to projects grid
    const projectsGrid = document.getElementById('projectsGrid');
    projectsGrid.appendChild(projectCard);

    // Add delete button if in edit mode
    if (isEditMode) {
        addDeleteButtonToProject(projectCard);
    }

    // Save to localStorage
    saveSkillsAndProjects();

    // Close modal and clear form
    document.getElementById('addProjectModal').style.display = 'none';
    clearProjectForm();

    // Re-initialize animations
    projectCard.style.opacity = '0';
    projectCard.style.transform = 'translateY(20px)';
    projectCard.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(projectCard);
    setTimeout(() => {
        projectCard.style.opacity = '1';
        projectCard.style.transform = 'translateY(0)';
    }, 100);
}

function addDeleteButtons() {
    // Add delete buttons to all skills (including original ones)
    document.querySelectorAll('.skill-item').forEach(skill => {
        if (!skill.querySelector('.delete-skill-btn')) {
            addDeleteButtonToSkill(skill);
        }
    });

    // Add delete buttons to all projects (including original ones)
    document.querySelectorAll('.project-card').forEach(project => {
        if (!project.querySelector('.delete-project-btn')) {
            addDeleteButtonToProject(project);
        }
    });
}

function removeDeleteButtons() {
    document.querySelectorAll('.delete-skill-btn, .delete-project-btn').forEach(btn => {
        btn.remove();
    });
}

function addDeleteButtonToSkill(skillItem) {
    if (skillItem.querySelector('.delete-skill-btn')) return;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-skill-btn';
    deleteBtn.innerHTML = '<i class="fas fa-times"></i>';
    deleteBtn.title = 'Delete skill';
    deleteBtn.style.cssText = `
        position: absolute;
        top: 5px;
        right: 5px;
        background: rgba(239, 68, 68, 0.9);
        color: white;
        border: none;
        border-radius: 50%;
        width: 25px;
        height: 25px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 12px;
        z-index: 10;
    `;
    
    skillItem.style.position = 'relative';
    deleteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (confirm('Are you sure you want to delete this skill?')) {
            skillItem.remove();
            saveSkillsAndProjects();
            // Re-initialize animations for remaining items
            initializeAnimations();
        }
    });
    
    skillItem.appendChild(deleteBtn);
}

function addDeleteButtonToProject(projectCard) {
    if (projectCard.querySelector('.delete-project-btn')) return;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-project-btn';
    deleteBtn.innerHTML = '<i class="fas fa-times"></i>';
    deleteBtn.title = 'Delete project';
    deleteBtn.style.cssText = `
        position: absolute;
        top: 10px;
        right: 10px;
        background: rgba(239, 68, 68, 0.9);
        color: white;
        border: none;
        border-radius: 50%;
        width: 30px;
        height: 30px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 14px;
        z-index: 10;
    `;
    
    projectCard.style.position = 'relative';
    deleteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (confirm('Are you sure you want to delete this project?')) {
            projectCard.remove();
            saveSkillsAndProjects();
            // Re-initialize animations for remaining items
            initializeAnimations();
        }
    });
    
    projectCard.appendChild(deleteBtn);
}

function clearSkillForm() {
    document.getElementById('skillName').value = '';
    document.getElementById('skillIcon').value = '';
    document.getElementById('skillCategory').value = 'frontend';
    document.getElementById('skillError').style.display = 'none';
}

function clearProjectForm() {
    document.getElementById('projectTitle').value = '';
    document.getElementById('projectType').value = '';
    document.getElementById('projectDescription').value = '';
    document.getElementById('projectIcon').value = '';
    document.getElementById('projectTech').value = '';
    document.getElementById('projectError').style.display = 'none';
}

function saveSkillsAndProjects() {
    const addedSkills = [];
    const addedProjects = [];

    // Save only manually added skills (those with data-skill-id that's not in original HTML)
    document.querySelectorAll('#frontendSkillsGrid .skill-item').forEach(skill => {
        const skillId = skill.getAttribute('data-skill-id');
        if (skillId) { // Only save manually added skills
            const skillName = skill.querySelector('span').textContent.trim();
            const skillIcon = skill.querySelector('i').className;
            addedSkills.push({
                name: skillName,
                icon: skillIcon,
                category: 'frontend',
                id: skillId
            });
        }
    });

    document.querySelectorAll('#backendSkillsGrid .skill-item').forEach(skill => {
        const skillId = skill.getAttribute('data-skill-id');
        if (skillId) { // Only save manually added skills
            const skillName = skill.querySelector('span').textContent.trim();
            const skillIcon = skill.querySelector('i').className;
            addedSkills.push({
                name: skillName,
                icon: skillIcon,
                category: 'backend',
                id: skillId
            });
        }
    });

    document.querySelectorAll('#editingSkillsGrid .skill-item').forEach(skill => {
        const skillId = skill.getAttribute('data-skill-id');
        if (skillId) { // Only save manually added skills
            const skillName = skill.querySelector('span').textContent.trim();
            const skillIcon = skill.querySelector('i').className;
            addedSkills.push({
                name: skillName,
                icon: skillIcon,
                category: 'editing',
                id: skillId
            });
        }
    });

    document.querySelectorAll('#otherSkillsGrid .skill-item').forEach(skill => {
        const skillId = skill.getAttribute('data-skill-id');
        if (skillId) { // Only save manually added skills
            const skillName = skill.querySelector('span').textContent.trim();
            const skillIcon = skill.querySelector('i').className;
            addedSkills.push({
                name: skillName,
                icon: skillIcon,
                category: 'other',
                id: skillId
            });
        }
    });

    // Save only manually added projects (those with data-project-id that's not in original HTML)
    document.querySelectorAll('.project-card').forEach(project => {
        const projectId = project.getAttribute('data-project-id');
        if (projectId) { // Only save manually added projects
            const title = project.querySelector('h3').textContent.trim();
            const type = project.querySelector('.project-type').textContent.trim();
            const description = project.querySelector('.project-description').textContent.trim();
            const icon = project.querySelector('.project-icon i').className;
            const techTags = Array.from(project.querySelectorAll('.tech-tag')).map(tag => tag.textContent.trim());
            
            addedProjects.push({
                title,
                type,
                description,
                icon,
                tech: techTags,
                id: projectId
            });
        }
    });

    localStorage.setItem('portfolioAddedSkills', JSON.stringify(addedSkills));
    localStorage.setItem('portfolioAddedProjects', JSON.stringify(addedProjects));
}

function loadSkillsAndProjects() {
    // Load manually added skills
    const savedSkills = localStorage.getItem('portfolioAddedSkills');
    if (savedSkills) {
        try {
            const skills = JSON.parse(savedSkills);
            const frontendGrid = document.getElementById('frontendSkillsGrid');
            const backendGrid = document.getElementById('backendSkillsGrid');
            const editingGrid = document.getElementById('editingSkillsGrid');
            const designGrid = document.getElementById('designSkillsGrid');
            const otherGrid = document.getElementById('otherSkillsGrid');

            skills.forEach(skill => {
                // Check if skill already exists
                const existingSkills = Array.from(document.querySelectorAll('.skill-item span')).map(s => s.textContent.trim());
                if (!existingSkills.includes(skill.name)) {
                    const skillItem = document.createElement('div');
                    skillItem.className = 'skill-item';
                    skillItem.setAttribute('data-editable', 'true');
                    skillItem.setAttribute('data-skill', skill.name);
                    skillItem.setAttribute('data-skill-id', skill.id);
                    
                    // Check if skill.icon is an image URL or icon class
                    const isImage = skill.icon.startsWith('http') || skill.icon.startsWith('https') || skill.icon.startsWith('/');
                    
                    if (isImage) {
                        skillItem.innerHTML = `
                            <img src="${skill.icon}" alt="${skill.name}" class="skill-image">
                            <span>${skill.name}</span>
                        `;
                    } else {
                        skillItem.innerHTML = `
                            <i class="${skill.icon}"></i>
                            <span>${skill.name}</span>
                        `;
                    }

                    let targetGrid;
                    if (skill.category === 'frontend') {
                        targetGrid = frontendGrid;
                    } else if (skill.category === 'backend') {
                        targetGrid = backendGrid;
                    } else if (skill.category === 'editing') {
                        targetGrid = editingGrid;
                    } else if (skill.category === 'design') {
                        targetGrid = designGrid;
                    } else {
                        targetGrid = otherGrid;
                    }
                    
                    // Handle legacy categories
                    if (skill.category === 'technical') {
                        // Move technical skills to frontend or backend based on skill name
                        const frontendKeywords = ['html', 'css', 'javascript', 'react', 'vue', 'angular', 'frontend'];
                        const isFrontend = frontendKeywords.some(keyword => skill.name.toLowerCase().includes(keyword));
                        targetGrid = isFrontend ? frontendGrid : backendGrid;
                    } else if (skill.category === 'soft') {
                        targetGrid = otherGrid;
                    }
                    
                    if (targetGrid) {
                        targetGrid.appendChild(skillItem);
                    }
                }
            });
        } catch (e) {
            console.error('Error loading skills:', e);
        }
    }

    // Load manually added projects
    const savedProjects = localStorage.getItem('portfolioAddedProjects');
    if (savedProjects) {
        try {
            const projects = JSON.parse(savedProjects);
            const projectsGrid = document.getElementById('projectsGrid');

            projects.forEach(project => {
                const projectCard = document.createElement('div');
                projectCard.className = 'project-card';
                projectCard.setAttribute('data-editable', 'true');
                projectCard.setAttribute('data-project-id', project.id);

                const techTagsHTML = project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('');

                projectCard.innerHTML = `
                    <div class="project-icon">
                        <i class="${project.icon}"></i>
                    </div>
                    <h3>${project.title}</h3>
                    <p class="project-type">${project.type}</p>
                    <p class="project-description">${project.description}</p>
                    <div class="project-tech">
                        ${techTagsHTML}
                    </div>
                `;

                projectsGrid.appendChild(projectCard);
            });
        } catch (e) {
            console.error('Error loading projects:', e);
        }
    }
}

