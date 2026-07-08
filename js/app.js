/* 
   CV/Resume Dynamic Application Logic
   Developer: Antigravity AI
   Features: Dynamic Card Rendering, Glassmorphic Modal Controller, Embedded PDF Viewer, Bilingual Switcher (EN/TH)
*/

document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const projectsGrid = document.getElementById('projects-grid');
  const modalOverlay = document.getElementById('project-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalSubtitle = document.getElementById('modal-subtitle');
  const modalHighlightsList = document.getElementById('modal-highlights');
  const modalPdfIframe = document.getElementById('modal-pdf-iframe');
  const modalDownloadBtn = document.getElementById('modal-download-btn');
  const modalOpenTabBtn = document.getElementById('modal-open-tab-btn');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const pdfLoadingOverlay = document.getElementById('pdf-loading-overlay');
  
  // Initialize Page
  init();

  function init() {
    try {
      // Check if projectsData is loaded from projects-data.js
      if (typeof projectsData === 'undefined' || !Array.isArray(projectsData)) {
        throw new Error("projectsData variable is not defined or is not an array. Make sure projects-data.js is loaded.");
      }
      
      // 1. Render all project cards
      renderProjects(projectsData);
      
      // 2. Setup event listeners
      setupEventListeners();
      
    } catch (error) {
      console.error('Initialization error:', error);
      projectsGrid.innerHTML = `
        <div class="glass-card" style="grid-column: 1/-1; text-align: center; border-color: rgba(239, 68, 68, 0.3);">
          <i class="fas fa-exclamation-triangle" style="font-size: 2rem; color: #ef4444; margin-bottom: 1rem;"></i>
          <h3 style="color: #ef4444; margin-bottom: 0.5rem;">Could Not Load Academic Projects</h3>
          <p style="color: var(--text-secondary);">The project database file (projects-data.js) is missing or has a typing error.</p>
          <div style="margin-top: 1.5rem;">
            <a href="documents/" class="cta-button" style="background: linear-gradient(135deg, #ef4444 0%, #b91c1c 100%);">
              <i class="fas fa-folder-open"></i> Browse Documents Folder Directly
            </a>
          </div>
        </div>
      `;
    }
  }

  // Translation Helper Function
  function getText(obj) {
    if (typeof obj === 'string') return obj;
    if (!obj) return '';
    const isThai = document.body.classList.contains('lang-th');
    return isThai ? (obj.th || obj.en) : (obj.en || obj.th);
  }

  // Render Projects Grid
  function renderProjects(projects) {
    projectsGrid.innerHTML = '';
    
    if (projects.length === 0) {
      const emptyMsg = document.body.classList.contains('lang-th') 
        ? 'ไม่พบโครงการวิชาการที่ค้นหา' 
        : 'No projects found matching the filter.';
      projectsGrid.innerHTML = `<p style="grid-column:1/-1; text-align:center; color:var(--text-muted);">${emptyMsg}</p>`;
      return;
    }

    projects.forEach(project => {
      // Create Project Card Element
      const card = document.createElement('div');
      card.className = 'project-card';
      card.setAttribute('data-id', project.id);
      
      const resolvedTitle = getText(project.title);
      const resolvedSubtitle = getText(project.subtitle);
      const resolvedDescription = getText(project.description);
      const resolvedTags = project.tags.map(tag => getText(tag));
      const detailsBtnText = document.body.classList.contains('lang-th') ? 'รายละเอียด' : 'Details';
      
      // Build HTML
      card.innerHTML = `
        <div class="project-header">
          <div class="project-category">${resolvedSubtitle}</div>
          <h3>${resolvedTitle}</h3>
          <p>${resolvedDescription}</p>
        </div>
        <div class="project-footer">
          <div class="project-tags">
            ${resolvedTags.map(tag => `<span class="tag-badge">${tag}</span>`).join('')}
          </div>
          <span class="view-details-btn">
            ${detailsBtnText} <i class="fas fa-arrow-right"></i>
          </span>
        </div>
      `;
      
      // Card Click Handler
      card.addEventListener('click', () => {
        openProjectModal({
          title: resolvedTitle,
          subtitle: resolvedSubtitle,
          pdfPath: project.pdfPath,
          highlights: project.highlights.map(h => getText(h))
        });
      });
      
      projectsGrid.appendChild(card);
    });
  }

  // Open Modal and display project details & PDF
  function openProjectModal(project) {
    // 1. Populate details
    modalTitle.textContent = project.title;
    modalSubtitle.textContent = project.subtitle;
    
    // Highlights list
    modalHighlightsList.innerHTML = '';
    project.highlights.forEach(highlight => {
      const li = document.createElement('li');
      li.textContent = highlight;
      modalHighlightsList.appendChild(li);
    });
    
    // 2. Setup download and external tab links
    modalDownloadBtn.setAttribute('href', project.pdfPath);
    modalDownloadBtn.setAttribute('download', `${project.title}.pdf`);
    modalOpenTabBtn.setAttribute('href', project.pdfPath);
    
    // 3. Setup PDF viewer iframe source
    // Show spinner overlay first
    pdfLoadingOverlay.style.opacity = '1';
    pdfLoadingOverlay.style.display = 'flex';
    
    modalPdfIframe.src = project.pdfPath;
    
    // Hide spinner once PDF loads
    modalPdfIframe.onload = () => {
      pdfLoadingOverlay.style.opacity = '0';
      setTimeout(() => {
        pdfLoadingOverlay.style.display = 'none';
      }, 500); // match CSS fade time
    };
    
    // 4. Activate Modal
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Lock scroll of background page
  }

  // Close Modal
  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = ''; // Unlock scroll
    // Clear PDF src to stop loading / playing audio
    modalPdfIframe.src = 'about:blank';
  }

  // Setup general page listeners
  function setupEventListeners() {
    // Language Switcher button
    const langToggleBtn = document.getElementById('lang-toggle-btn');
    if (langToggleBtn) {
      langToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('lang-th');
        // Re-render project cards dynamically to match chosen language
        renderProjects(projectsData);
      });
    }

    // TBSCC 2026 x Bonus Suki Activity click handler
    const tbsccActivity = document.getElementById('tbscc-activity');
    if (tbsccActivity) {
      tbsccActivity.addEventListener('click', () => {
        const isThai = document.body.classList.contains('lang-th');
        openProjectModal({
          title: isThai ? "การแข่งขันเคสธุรกิจ TBSCC 2026 x โบนัสสุกี้" : "TBSCC 2026 x Bonus Suki",
          subtitle: isThai ? "การแข่งขันเคสธุรกิจ คณะพาณิชยศาสตร์และการบัญชี มหาวิทยาลัยธรรมศาสตร์ 2569" : "Thammasat Business School Case Competition 2026",
          pdfPath: "documents/Bonus Suki Paper.pdf",
          highlights: isThai ? [
            "ศึกษาวิจัยตลาดสุกี้ประหยัดงบของไทยและเปรียบเทียบกับคู่แข่งหลัก (สุกี้ตี๋น้อย, ลัคกี้สุกี้) เพื่อจัดทำ SWOT analysis สำหรับโบนัสสุกี้",
            "วางแผนแคมเปญการตลาดเพื่อดึงดูดลูกค้า Gen Z ผ่านช่องทางโซเชียลมีเดีย เมนูพิเศษตามฤดูกาล และกิจกรรมส่งเสริมการขายในร้าน",
            "คำนวณต้นทุนการตลาด ประมาณการยอดขายรวม และประเมินอัตราผลตอบแทนจากการลงทุน (ROI) สำหรับแผนการตลาดที่นำเสนอ"
          ] : [
            "Researched the Thai budget suki market and compared competitors like Suki Teenoi and Lucky Suki to create a SWOT analysis for Bonus Suki.",
            "Planned marketing campaigns to attract Gen Z customers through social media, seasonal menus, and in-store activities.",
            "Calculated costs, projected revenues, and estimated return on investment for the proposed marketing plans."
          ]
        });
      });
    }

    // Education Section click handler (Sophomore Transcript)
    const educationActivity = document.getElementById('education-activity');
    if (educationActivity) {
      educationActivity.addEventListener('click', () => {
        const isThai = document.body.classList.contains('lang-th');
        openProjectModal({
          title: isThai ? "รายระเอียดผลการเรียน (ทรานสคริปต์)" : "Sophomore Academic Transcript",
          subtitle: isThai ? "มหาวิทยาลัยธรรมศาสตร์" : "Thammasat University",
          pdfPath: "documents/Sophomore_Transcript.pdf",
          highlights: isThai ? [
            "ผลการเรียนเฉลี่ยสะสม (GPA) เท่ากับ 3.77 จาก 4.00 แสดงถึงผลสัมฤทธิ์ทางการศึกษาที่ยอดเยี่ยมสม่ำเสมอ",
            "ผ่านการศึกษารายวิชาบริหารธุรกิจหลัก ได้แก่ การวิเคราะห์งบการเงิน (Financial Statement Analysis) และการบริหารการเงิน (Financial Management)",
            "คาดว่าจะสำเร็จการศึกษาหลักสูตรบริหารธุรกิจบัณฑิต สาขาวิชาการเงิน ในเดือนพฤษภาคม 2570"
          ] : [
            "Achieved a Cumulative GPA of 3.77 out of 4.00, demonstrating consistent academic excellence.",
            "Completed critical foundational business coursework, including Financial Statement Analysis and Financial Management.",
            "Expected graduation with a Bachelor of Business Administration, Major in Finance, in May 2027."
          ]
        });
      });
    }

    // Modal Close button
    modalCloseBtn.addEventListener('click', closeModal);
    
    // Modal Close via overlay click
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        closeModal();
      }
    });

    // Close via Escape Key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
        closeModal();
      }
    });
  }
});
