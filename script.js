
/* =========================================
   AFRA KAFIL AHMED — DATA ANALYTICS PORTFOLIO
   Dynamic portfolio content
========================================= */


/* -----------------------------------------
   1. PROJECT INFORMATION
----------------------------------------- */

const projects = [
    {
        number: "01",
        title: "Superstore Sales Analysis & Interactive Reporting",
        category: "Business Intelligence",
        description:
            "An interactive sales reporting project focused on exploring business performance and presenting information through a visual report.",
        visual: "SUPERSTORE",
        tools: ["Data Analysis", "Reporting", "Interactive HTML"],
        deliverables: [
            {
                name: "Documentation Folder",
                url: "assests/projects/Superstore sales Analysis/Documentation/"
            },
            {
                name: "Interactive Colourful Report",
                url: "assests/projects/Superstore sales Analysis/interactive_colorful_report.html"
            }
        ]
    },
    {
        number: "02",
        title: "E-Commerce Data Analysis",
        category: "Data Analytics",
        description:
            "An e-commerce analysis project using a dataset and analytical notebook, supported by a presentation and visual documentation.",
        visual: "E-COMMERCE",
        tools: ["Python", "Jupyter Notebook", "Data Analysis"],
        deliverables: [
            {
                name: "Dataset Folder",
                url: "assests/projects/E-commerce Data Analysis/Dataset/"
            },
            {
                name: "Graphs Folder",
                url: "assests/projects/E-commerce Data Analysis/Graphs/"
            },
            {
                name: "Jupyter File Folder",
                url: "assests/projects/E-commerce Data Analysis/Jupyter file/"
            },
            {
                name: "PowerPoint Folder",
                url: "assests/projects/E-commerce Data Analysis/Powerpoint/"
            }
        ]
    },
    {
        number: "03",
        title: "Telco Customer Churn Analysis",
        category: "Customer Analytics",
        description:
            "A customer churn analysis project supported by a Jupyter notebook, dataset, written report and presentation.",
        visual: "CUSTOMER CHURN",
        tools: ["Python", "Jupyter Notebook", "Customer Analytics"],
        deliverables: [
            {
                name: "Dataset Folder",
                url: "assests/projects/Telco Customer Churn/Dataset/"
            },
            {
                name: "Documentation Folder",
                url: "assests/projects/Telco Customer Churn/Documentation/"
            },
            {
                name: "Jupyter File Folder",
                url: "assests/projects/Telco Customer Churn/Jupyter file/"
            },
            {
                name: "PowerPoint Folder",
                url: "assests/projects/Telco Customer Churn/Powerpoint/"
            }
        ]
    },
    {
        number: "04",
        title: "Retail Sales Analysis",
        category: "Business Analytics",
        description:
            "A retail sales analysis project documented through a reflection document, Jupyter notebook, dataset and presentation.",
        visual: "RETAIL SALES",
        tools: ["Python", "Jupyter Notebook", "Retail Analytics"],
        deliverables: [
            {
                name: "Dataset Folder",
                url: "assests/projects/Retails Sales Analysis/Dataset/"
            },
            {
                name: "Documentation Folder",
                url: "assests/projects/Retails Sales Analysis/Documentation/"
            },
            {
                name: "Jupyter File Folder",
                url: "assests/projects/Retails Sales Analysis/Jupyter file/"
            },
            {
                name: "PowerPoint Folder",
                url: "assests/projects/Retails Sales Analysis/Powerpoint/"
            }
        ]
    },
    {
        number: "05",
        title: "E-Commerce Analysis Using Tableau",
        category: "Data Visualisation",
        description:
            "A Tableau-based e-commerce analysis project supported by a workbook, graphs, dashboard images and documentation.",
        visual: "TABLEAU",
        tools: ["Tableau", "Data Visualisation", "E-Commerce"],
        deliverables: [
            {
                name: "Dataset Folder",
                url: "assests/projects/E-commerce Using Tableau/Dataset/"
            },
            {
                name: "Documentation Folder",
                url: "assests/projects/E-commerce Using Tableau/Documentation/"
            },
            {
                name: "Graphs Folder",
                url: "assests/projects/E-commerce Using Tableau/Graphs/"
            },
            {
                name: "Tableau Folder",
                url: "assests/projects/E-commerce Using Tableau/Tableau/"
            }
        ]
    },
    {
        number: "06",
        title: "Data Extraction and ETL Pipeline Using Amazon Glue",
        category: "Big Data",
        description:
            "A documented project focused on data extraction and ETL pipeline concepts using Amazon Web Services Glue.",
        visual: "BIG DATA",
        tools: ["Big Data", "Amazon Web Services", "ETL Concepts"],
        deliverables: [
            {
                name: "Data Extraction Document",
                url: "assests/projects/Data Extraction and ETL Pipeline using Amazon Glue/Data Extraction Document.docx"
            }
        ]
    }
];


/* -----------------------------------------
   2. INTERNSHIP INFORMATION
----------------------------------------- */

const internships = [
    {
        title: "Enterprise Business Intelligence and Analytics Platform",
        organisation: "TCS iON",
        date: "August 2026",
        description:
            "Industry-oriented learning experience involving retail sales analysis and business intelligence.",
        certificate:
            "assests/internships/Enterprise Business Intelligence and Analytics Platform Internship.pdf"
    },
    {
        title: "Secured Docker Based Lab: Enforcing End-to-End Security",
        organisation: "TCS iON",
        date: "September 2025",
        description:
            "Virtual internship focused on Docker-based lab security, cybersecurity and DevOps concepts.",
        certificate:
            "assests/internships/Secured Docker Based Lab Enforcing End-To-End Security Internship 1.pdf"
    }
];


/* -----------------------------------------
   3. CERTIFICATE INFORMATION
----------------------------------------- */

const certificates = [
    {
        title: "Certificate in Artificial Intelligence",
        organisation: "Amity University",
        file: "assests/certificates/Certificate- Ai.pdf"
    },
    {
        title: "Certificate in Advanced Excel",
        organisation: "Amity University",
        file: "assests/certificates/Excel Certificate.pdf"
    },
    {
        title: "Data Analysis Using Excel",
        organisation: "TCS iON",
        file: "assests/certificates/Data analysis using excel.pdf"
    },
    {
        title: "Usability Design of Software Applications",
        organisation: "TCS iON",
        file: "assests/certificates/Usability design and software application.pdf"
    },
    {
        title: "Data Mining and Warehousing",
        organisation: "TCS iON",
        file: "assests/certificates/Data mining and warehouse certificate.pdf"
    },
    {
        title: "Basics of Customer Services",
        organisation: "TCS iON",
        file: "assests/certificates/Basics of Customer Services Certificate.pdf"
    },
    {
        title: "Certificate Course in Strategic Human Resource Management",
        organisation: "Amity University",
        file: "assests/certificates/HRM_Certificate.pdf"
    },
    {
        title: "Certificate Course in Basic Mathematics",
        organisation: "Amity University",
        file: "assests/certificates/MATHSCertificate.pdf"
    },
    {
        title: "Certificate in Principles of Retailing",
        organisation: "Amity University",
        file: "assests/certificates/Retailing_Certificate.pdf"
    }
];


/* -----------------------------------------
   4. COMMON HELPER FUNCTIONS
----------------------------------------- */

function createElement(tag, className = "", textContent = "") {
    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (textContent !== "") {
        element.textContent = textContent;
    }

    return element;
}


function createExternalLink(url, className, label) {
    const link = document.createElement("a");

    link.className = className;
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = label;

    return link;
}


function updateCount(elementId, count, suffix = "") {
    const element = document.getElementById(elementId);

    if (element) {
        element.textContent =
            `${String(count).padStart(2, "0")}${suffix}`;
    }
}


/* -----------------------------------------
   5. PROJECT CARDS
----------------------------------------- */

function createProjectCard(project) {
    const card = createElement("article", "showcase-card");

    // Project visual
    const visual = createElement("div", "showcase-visual");

    const visualNumber = createElement(
        "span",
        "visual-number",
        project.number
    );

    const visualLabel = createElement(
        "span",
        "visual-label",
        project.visual
    );

    visual.append(visualNumber, visualLabel);

    // Project content
    const body = createElement("div", "showcase-body");

    const meta = createElement("div", "showcase-meta");

    const category = createElement(
        "span",
        "showcase-category",
        project.category
    );

    const index = createElement(
        "span",
        "showcase-index",
        `PROJECT ${project.number}`
    );

    meta.append(category, index);

    const title = createElement("h3", "", project.title);

    const description = createElement(
        "p",
        "showcase-description",
        project.description
    );

    // Technology tags
    const tags = createElement("div", "project-tags");

    project.tools.forEach(tool => {
        tags.appendChild(createElement("span", "", tool));
    });

    // Project deliverables
    const details = createElement("details", "project-details");

    const summary = createElement(
        "summary",
        "",
        "Explore Project Deliverables"
    );

    const deliverableList = createElement(
        "div",
        "deliverable-list"
    );

    project.deliverables.forEach(item => {
        if (!item.url) return;

        const link = document.createElement("a");

        link.className = "deliverable-link";
        link.href = item.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        const name = createElement("span", "", item.name);
        const arrow = createElement("span", "", "↗");

        link.append(name, arrow);
        deliverableList.appendChild(link);
    });

    if (deliverableList.children.length === 0) {
        deliverableList.appendChild(
            createElement(
                "p",
                "no-files",
                "Project files will be added here soon."
            )
        );
    }

    details.append(summary, deliverableList);
    body.append(meta, title, description, tags, details);
    card.append(visual, body);

    return card;
}


function renderProjects() {
    const projectList = document.getElementById("project-list");

    if (!projectList) return;

    projectList.replaceChildren();

    projects.forEach(project => {
        projectList.appendChild(createProjectCard(project));
    });

    updateCount("project-count", projects.length);
    updateCount(
        "project-count-label",
        projects.length,
        " PROJECTS"
    );
}


/* -----------------------------------------
   6. INTERNSHIP CARDS
----------------------------------------- */

function createInternshipCard(internship) {
    const card = createElement("article", "info-card");

    const title = createElement("h3", "", internship.title);

    const organisation = createElement(
        "p",
        "info-organisation",
        internship.organisation
    );

    const description = createElement(
        "p",
        "",
        internship.description
    );

    const date = createElement(
        "span",
        "info-date",
        internship.date
    );

    card.append(title, organisation, description, date);

    if (internship.certificate) {
        card.appendChild(
            createExternalLink(
                internship.certificate,
                "info-link",
                "View Certificate ↗"
            )
        );
    }

    return card;
}


function renderInternships() {
    const internshipList =
        document.getElementById("internship-list");

    if (!internshipList) return;

    internshipList.replaceChildren();

    internships.forEach(internship => {
        internshipList.appendChild(
            createInternshipCard(internship)
        );
    });

    updateCount("internship-count", internships.length);
}


/* -----------------------------------------
   7. CERTIFICATE CARDS
----------------------------------------- */

function createCertificateCard(certificate) {
    const card = createElement("article", "info-card");

    const title = createElement(
        "h3",
        "",
        certificate.title
    );

    const organisation = createElement(
        "p",
        "info-organisation",
        certificate.organisation
    );

    card.append(title, organisation);

    if (certificate.file) {
        card.appendChild(
            createExternalLink(
                certificate.file,
                "info-link",
                "View Certificate ↗"
            )
        );
    }

    return card;
}


function renderCertificates() {
    const certificateList =
        document.getElementById("certificate-list");

    if (!certificateList) return;

    certificateList.replaceChildren();

    if (certificates.length === 0) {
        certificateList.appendChild(
            createElement(
                "p",
                "empty-state",
                "Certificates will be added here soon."
            )
        );

        return;
    }

    certificates.forEach(certificate => {
        certificateList.appendChild(
            createCertificateCard(certificate)
        );
    });

    updateCount("certificate-count", certificates.length);
}


/* -----------------------------------------
   8. FOOTER YEAR
----------------------------------------- */

function updateFooterYear() {
    const yearElement =
        document.getElementById("current-year");

    if (yearElement) {
        yearElement.textContent =
            new Date().getFullYear();
    }
}


/* -----------------------------------------
   9. INITIALISE PORTFOLIO
----------------------------------------- */

function initialisePortfolio() {
    renderProjects();
    renderInternships();
    renderCertificates();
    updateFooterYear();
}

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initialisePortfolio
    );
} else {
    initialisePortfolio();
}
